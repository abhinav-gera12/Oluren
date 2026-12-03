from decimal import Decimal

from carevia.quote import Quote, build_quote


def test_customer_pays_service_plus_travel_and_caregiver_keeps_eighty_five_percent() -> None:
    quote = build_quote(
        service_fee_paise=180_000,
        road_distance_km=Decimal("8.4"),
        commission_rule_version="2026-12-03",
        travel_rule_version="2026-12-03",
        service_base_id="base-simran",
    )
    assert quote.travel_fee_paise == 8_000
    assert quote.commission_paise == 27_000
    assert quote.customer_pays_paise == 188_000
    assert quote.caregiver_receives_paise == 161_000
    assert quote.customer_pays_paise == quote.service_fee_paise + quote.travel_fee_paise


def test_a_later_rule_change_does_not_alter_a_stored_quote() -> None:
    stored = build_quote(
        service_fee_paise=100_000,
        road_distance_km=Decimal("15"),
        commission_rule_version="2026-12-03",
        travel_rule_version="2026-12-03",
        service_base_id="base-1",
    )
    snapshot = Quote(
        service_fee_paise=stored.service_fee_paise,
        commission_paise=stored.commission_paise,
        travel_fee_paise=stored.travel_fee_paise,
        customer_pays_paise=stored.customer_pays_paise,
        caregiver_receives_paise=stored.caregiver_receives_paise,
        commission_rule_version=stored.commission_rule_version,
        travel_rule_version=stored.travel_rule_version,
        service_base_id=stored.service_base_id,
    )
    changed = build_quote(
        service_fee_paise=100_000,
        road_distance_km=Decimal("3"),
        commission_rule_version="2099-01-01",
        travel_rule_version="2099-01-01",
        service_base_id="base-2",
    )
    assert stored == snapshot
    assert changed.travel_fee_paise == 0
    assert stored.travel_fee_paise == 20_000
