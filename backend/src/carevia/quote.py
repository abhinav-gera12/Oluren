from dataclasses import dataclass
from decimal import Decimal

from carevia.travel import travel_fee_paise

COMMISSION_NUMERATOR = 15
COMMISSION_DENOMINATOR = 100


@dataclass(frozen=True)
class Quote:
    service_fee_paise: int
    commission_paise: int
    travel_fee_paise: int
    customer_pays_paise: int
    caregiver_receives_paise: int
    commission_rule_version: str
    travel_rule_version: str
    service_base_id: str


def build_quote(
    *,
    service_fee_paise: int,
    road_distance_km: Decimal,
    commission_rule_version: str,
    travel_rule_version: str,
    service_base_id: str,
) -> Quote:
    if service_fee_paise < 0:
        raise ValueError("service fee cannot be negative")
    commission = service_fee_paise * COMMISSION_NUMERATOR // COMMISSION_DENOMINATOR
    travel = travel_fee_paise(road_distance_km)
    return Quote(
        service_fee_paise=service_fee_paise,
        commission_paise=commission,
        travel_fee_paise=travel,
        customer_pays_paise=service_fee_paise + travel,
        caregiver_receives_paise=service_fee_paise - commission + travel,
        commission_rule_version=commission_rule_version,
        travel_rule_version=travel_rule_version,
        service_base_id=service_base_id,
    )
