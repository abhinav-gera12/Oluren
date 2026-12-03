from decimal import Decimal

from carevia.cancellation import cancellation_settlement
from carevia.quote import build_quote


def _quote(service_fee_paise: int = 100_001) -> object:
    return build_quote(
        service_fee_paise=service_fee_paise,
        road_distance_km=Decimal("8.4"),
        commission_rule_version="2026-12-03",
        travel_rule_version="2026-12-03",
        service_base_id="base-1",
    )


def test_early_cancel_refunds_everything_and_pays_the_caregiver_nothing() -> None:
    settlement = cancellation_settlement(_quote(), hours_before_start=25, en_route=False)
    assert settlement.customer_refund_paise == 100_001 + 8_000
    assert settlement.caregiver_paise == 0
    assert settlement.platform_paise == 0


def test_late_cancel_before_departure_refunds_half_the_service_fee_plus_travel() -> None:
    settlement = cancellation_settlement(_quote(), hours_before_start=2, en_route=False)
    assert settlement.customer_refund_paise == (100_001 // 2) + 8_000
    assert settlement.platform_paise == 100_001 - (100_001 // 2)
    assert settlement.caregiver_paise == 0


def test_cancel_after_en_route_pays_the_caregiver_the_travel_fee_only() -> None:
    settlement = cancellation_settlement(_quote(), hours_before_start=25, en_route=True)
    assert settlement.customer_refund_paise == 100_001 // 2
    assert settlement.caregiver_paise == 8_000
    assert settlement.platform_paise == 100_001 - (100_001 // 2)
    assert (
        settlement.customer_refund_paise + settlement.caregiver_paise + settlement.platform_paise
        == 100_001 + 8_000
    )
