import json

import pytest
from django.test import Client
from django.utils import timezone
from datetime import timedelta

from apps.marketplace.models import Booking, LedgerEntry, SandboxPayment
from apps.marketplace.services import seed_catalogue


@pytest.fixture
def client(db):
    seed_catalogue()
    return Client()


def _quote(client, professional="simran", service="home_nursing", hours=4):
    response = client.post(
        "/api/quotes",
        data={"professional_id": professional, "service_code": service, "duration_hours": hours},
        content_type="application/json",
    )
    assert response.status_code == 201
    return response.json()


def _pay(client, quote, customer="riya", key="pay-1"):
    booking = client.post(
        "/api/bookings",
        data=json.dumps({"quote_id": quote["id"], "customer_id": customer}),
        content_type="application/json",
    )
    assert booking.status_code == 201
    booking_id = booking.json()["id"]
    paid = client.post(
        "/api/payments/sandbox/confirm",
        data=json.dumps({"booking_id": booking_id, "idempotency_key": key}),
        content_type="application/json",
    )
    return booking_id, paid


def test_unverified_customer_cannot_start_payment(client):
    quote = _quote(client)
    refused = client.post(
        "/api/bookings",
        data=json.dumps({"quote_id": quote["id"], "customer_id": "unverified"}),
        content_type="application/json",
    )
    assert refused.status_code == 403
    assert Booking.objects.count() == 0


def test_repeated_confirm_creates_one_payment(client):
    quote = _quote(client)
    booking_id, first = _pay(client, quote)
    assert first.status_code == 200
    second = client.post(
        "/api/payments/sandbox/confirm",
        data=json.dumps({"booking_id": booking_id, "idempotency_key": "pay-1"}),
        content_type="application/json",
    )
    assert second.status_code == 200
    assert first.json()["payment_id"] == second.json()["payment_id"]
    assert SandboxPayment.objects.count() == 1
    assert LedgerEntry.objects.filter(kind="customer_payment").count() == 1
    assert Booking.objects.get(pk=booking_id).state == "PAID"
    assert first.json()["booking"]["confirmed"] is False


def test_decline_records_one_full_refund_and_accept_is_required_to_confirm(client):
    quote = _quote(client)
    booking_id, paid = _pay(client, quote, key="pay-decline")
    wrong = client.post(
        f"/api/bookings/{booking_id}/accept",
        data=json.dumps({"professional_id": "ananya"}),
        content_type="application/json",
    )
    assert wrong.status_code == 403
    declined = client.post(
        f"/api/bookings/{booking_id}/decline",
        data=json.dumps({"professional_id": "simran"}),
        content_type="application/json",
    )
    assert declined.status_code == 200
    assert declined.json()["state"] == "REFUNDED"
    again = client.post(
        f"/api/bookings/{booking_id}/decline",
        data=json.dumps({"professional_id": "simran"}),
        content_type="application/json",
    )
    assert again.status_code == 409
    assert LedgerEntry.objects.filter(kind="refund").count() == 1
    refund = LedgerEntry.objects.get(kind="refund")
    assert refund.amount_paise == paid.json()["booking"]["customer_pays_paise"]


def test_acceptance_is_the_only_confirmed_state(client):
    quote = _quote(client, professional="ananya", service="elderly_care", hours=2)
    booking_id, _paid = _pay(client, quote, key="pay-accept")
    accepted = client.post(
        f"/api/bookings/{booking_id}/accept",
        data=json.dumps({"professional_id": "ananya"}),
        content_type="application/json",
    )
    assert accepted.status_code == 200
    assert accepted.json()["state"] == "ACCEPTED"
    assert accepted.json()["confirmed"] is True


def test_payment_window_expires(client):
    quote = _quote(client)
    created = client.post(
        "/api/bookings",
        data=json.dumps({"quote_id": quote["id"], "customer_id": "riya"}),
        content_type="application/json",
    )
    booking = Booking.objects.get(pk=created.json()["id"])
    booking.created_at = timezone.now() - timedelta(minutes=16)
    booking.save(update_fields=["created_at"])
    expired = client.post(
        "/api/payments/sandbox/confirm",
        data=json.dumps({"booking_id": booking.id, "idempotency_key": "late"}),
        content_type="application/json",
    )
    assert expired.status_code == 409
    assert Booking.objects.get(pk=booking.id).state == "EXPIRED"
    assert SandboxPayment.objects.count() == 0
