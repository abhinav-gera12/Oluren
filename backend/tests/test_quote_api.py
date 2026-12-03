import pytest
from django.test import Client

from apps.marketplace.models import Professional, StoredQuote
from apps.marketplace.services import seed_catalogue


@pytest.fixture
def client(db):
    seed_catalogue()
    return Client()


def test_catalogue_lists_only_the_active_tricity_services(client):
    response = client.get("/api/catalogue")
    body = response.json()
    assert [city["name"] for city in body["cities"]] == ["Chandigarh", "Mohali", "Panchkula"]
    assert [service["code"] for service in body["services"]] == [
        "home_nursing",
        "elderly_care",
        "general_caregiving",
    ]


def test_unapproved_professional_is_hidden_and_cannot_be_quoted(client):
    listed = client.get("/api/professionals?city=Mohali&service=home_nursing").json()
    assert listed["professionals"] == []
    refused = client.post(
        "/api/quotes",
        data={"professional_id": "pending-nurse", "service_code": "home_nursing", "duration_hours": 2},
        content_type="application/json",
    )
    assert refused.status_code == 400


def test_stored_quote_does_not_change_when_the_hourly_rate_changes(client):
    created = client.post(
        "/api/quotes",
        data={"professional_id": "simran", "service_code": "home_nursing", "duration_hours": 4},
        content_type="application/json",
    )
    assert created.status_code == 201
    original = created.json()
    assert original["service_fee_paise"] == 180_000
    assert original["travel_fee_paise"] == 0
    assert original["customer_pays_paise"] == 180_000
    assert "platform_fee_paise" not in original
    Professional.objects.filter(slug="simran").update(hourly_rate_paise=99_000)
    stored = StoredQuote.objects.get(pk=original["id"])
    assert stored.service_fee_paise == 180_000
    assert stored.customer_pays_paise == 180_000
