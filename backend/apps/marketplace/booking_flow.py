from datetime import date, timedelta

from django.db import transaction
from django.utils import timezone

from carevia.states import InvalidTransition, transition

from apps.marketplace.models import Booking, Customer, LedgerEntry, SandboxPayment, StoredQuote

PAYMENT_WINDOW = timedelta(minutes=15)


class BookingError(Exception):
    def __init__(self, code: str, message: str, status: int) -> None:
        self.code = code
        self.message = message
        self.status = status
        super().__init__(message)


def booking_payload(booking: Booking) -> dict:
    quote = booking.quote
    return {
        "id": booking.id,
        "reference": booking.reference,
        "state": booking.state,
        "confirmed": booking.state == "ACCEPTED",
        "customer_id": booking.customer.slug,
        "professional_id": quote.professional.slug,
        "professional_name": quote.professional.name,
        "professional_role": quote.professional.role_label,
        "service_code": quote.service.code,
        "service_name": quote.service.name,
        "duration_hours": quote.duration_hours,
        "service_fee_paise": quote.service_fee_paise,
        "travel_fee_paise": quote.travel_fee_paise,
        "customer_pays_paise": quote.customer_pays_paise,
        "commission_paise": quote.commission_paise,
        "caregiver_receives_paise": quote.caregiver_receives_paise,
        "public_area": quote.professional.public_area,
        "preferred_on": booking.preferred_on.isoformat() if booking.preferred_on else None,
    }


@transaction.atomic
def open_booking(*, quote: StoredQuote, customer: Customer, preferred_on: date | None = None) -> Booking:
    if not customer.verified:
        raise BookingError("customer_unverified", "A verified customer is required before payment.", 403)
    if Booking.objects.filter(quote=quote).exists():
        raise BookingError("quote_already_used", "This quote already has a booking.", 409)
    return Booking.objects.create(customer=customer, quote=quote, state="PAYMENT_PENDING", preferred_on=preferred_on)


def confirm_sandbox_payment(*, booking: Booking, idempotency_key: str) -> SandboxPayment:
    existing = SandboxPayment.objects.filter(idempotency_key=idempotency_key).first()
    if existing is not None:
        if existing.booking_id != booking.id:
            raise BookingError("idempotency_key_reused", "This payment key belongs to another booking.", 409)
        return existing
    if SandboxPayment.objects.filter(booking=booking).exists():
        return booking.sandboxpayment
    if booking.state == "PAYMENT_PENDING" and timezone.now() - booking.created_at > PAYMENT_WINDOW:
        booking.state = transition(booking.state, "payment_expired")
        booking.save(update_fields=["state"])
        raise BookingError("payment_expired", "The 15 minute payment window has closed.", 409)
    return _capture_payment(booking, idempotency_key)


@transaction.atomic
def _capture_payment(booking: Booking, idempotency_key: str) -> SandboxPayment:
    booking = Booking.objects.select_for_update().select_related("quote").get(pk=booking.pk)
    already = SandboxPayment.objects.filter(booking=booking).first()
    if already is not None:
        return already
    try:
        booking.state = transition(booking.state, "payment_confirmed")
    except InvalidTransition as error:
        raise BookingError("invalid_state", str(error), 409) from error
    booking.save(update_fields=["state"])
    payment = SandboxPayment.objects.create(
        booking=booking,
        idempotency_key=idempotency_key,
        amount_paise=booking.quote.customer_pays_paise,
    )
    LedgerEntry.objects.create(
        booking=booking,
        kind="customer_payment",
        amount_paise=booking.quote.customer_pays_paise,
    )
    return payment


@transaction.atomic
def decide_booking(*, booking: Booking, professional_slug: str, event: str) -> Booking:
    professional = booking.quote.professional
    if professional.slug != professional_slug:
        raise BookingError("wrong_professional", "Only the booked professional can answer this request.", 403)
    try:
        booking.state = transition(booking.state, event)
    except InvalidTransition as error:
        raise BookingError("invalid_state", str(error), 409) from error
    booking.save(update_fields=["state"])
    if event == "professional_declined":
        booking.state = transition(booking.state, "refund_recorded")
        booking.save(update_fields=["state"])
        LedgerEntry.objects.create(
            booking=booking,
            kind="refund",
            amount_paise=booking.quote.customer_pays_paise,
        )
    return booking
