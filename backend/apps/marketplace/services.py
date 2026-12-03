from decimal import Decimal

from carevia.quote import COMMISSION_DENOMINATOR, COMMISSION_NUMERATOR, build_quote

from apps.catalogue.models import City, Service
from apps.marketplace.models import Professional, StoredQuote

RULE_VERSION = "2026-12-03"


def seed_catalogue() -> None:
    from apps.marketplace.models import Customer

    for code, name in (("chandigarh", "Chandigarh"), ("mohali", "Mohali"), ("panchkula", "Panchkula")):
        City.objects.get_or_create(code=code, defaults={"name": name, "active": True})
    for code, name in (
        ("home_nursing", "Home nursing"),
        ("elderly_care", "Elderly care"),
        ("general_caregiving", "General caregiving"),
    ):
        Service.objects.get_or_create(code=code, defaults={"name": name, "active": True})
    Customer.objects.get_or_create(slug="riya", defaults={"name": "Riya Kapoor", "verified": True})
    Customer.objects.get_or_create(slug="unverified", defaults={"name": "Unverified Customer", "verified": False})
    by_city = {city.code: city for city in City.objects.all()}
    by_service = {service.code: service for service in Service.objects.all()}
    simran, _created = Professional.objects.get_or_create(
        slug="simran",
        name="Simran Kaur",
        role_label="Registered Nurse",
        hourly_rate_paise=45_000,
        status="approved",
        city=by_city["chandigarh"],
        public_area="Chandigarh",
        sandbox_road_km=Decimal("2.4"),
        years=8,
        rating=Decimal("4.9"),
    )
    simran.services.add(by_service["home_nursing"])
    ananya, _created = Professional.objects.get_or_create(
        slug="ananya",
        name="Ananya Sharma",
        role_label="Senior Caregiver",
        hourly_rate_paise=35_000,
        status="approved",
        city=by_city["chandigarh"],
        public_area="Chandigarh",
        sandbox_road_km=Decimal("3.1"),
        years=6,
        rating=Decimal("4.8"),
    )
    ananya.services.add(by_service["elderly_care"], by_service["general_caregiving"])
    pending, _created = Professional.objects.get_or_create(
        slug="pending-nurse",
        name="Unapproved Nurse",
        role_label="Registered Nurse",
        hourly_rate_paise=40_000,
        status="pending",
        city=by_city["mohali"],
        public_area="Mohali",
        sandbox_road_km=Decimal("8.4"),
        years=2,
        rating=Decimal("4.0"),
    )
    pending.services.add(by_service["home_nursing"])


def issue_quote(*, professional: Professional, service: Service, duration_hours: int) -> StoredQuote:
    if professional.status != "approved":
        raise PermissionError("professional is not approved")
    if not service.active or not professional.services.filter(pk=service.pk).exists():
        raise ValueError("professional does not offer this service")
    if duration_hours < 1:
        raise ValueError("duration must be at least one hour")
    priced = build_quote(
        service_fee_paise=professional.hourly_rate_paise * duration_hours,
        road_distance_km=professional.sandbox_road_km,
        commission_rule_version=RULE_VERSION,
        travel_rule_version=RULE_VERSION,
        service_base_id=f"{professional.slug}:{professional.city.code}",
    )
    return StoredQuote.objects.create(
        professional=professional,
        service=service,
        duration_hours=duration_hours,
        service_fee_paise=priced.service_fee_paise,
        commission_paise=priced.commission_paise,
        travel_fee_paise=priced.travel_fee_paise,
        customer_pays_paise=priced.customer_pays_paise,
        caregiver_receives_paise=priced.caregiver_receives_paise,
        commission_rule_version=priced.commission_rule_version,
        travel_rule_version=priced.travel_rule_version,
        service_base_id=priced.service_base_id,
    )


def quote_payload(quote: StoredQuote) -> dict:
    return {
        "id": quote.id,
        "professional_id": quote.professional.slug,
        "service_code": quote.service.code,
        "duration_hours": quote.duration_hours,
        "service_fee_paise": quote.service_fee_paise,
        "travel_fee_paise": quote.travel_fee_paise,
        "customer_pays_paise": quote.customer_pays_paise,
        "commission_paise": quote.commission_paise,
        "caregiver_receives_paise": quote.caregiver_receives_paise,
        "commission_rule_version": quote.commission_rule_version,
        "travel_rule_version": quote.travel_rule_version,
        "commission_rate": f"{COMMISSION_NUMERATOR}/{COMMISSION_DENOMINATOR}",
    }
