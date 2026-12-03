from decimal import Decimal, ROUND_CEILING

RUPEES_PER_CHARGEABLE_KM = 20
PAISE_PER_RUPEE = 100


def travel_fee_paise(road_distance_km: Decimal) -> int:
    """First 5 km free. Each further kilometre, or part of one, is ₹20."""
    if road_distance_km < 0:
        raise ValueError("road distance cannot be negative")
    extra = road_distance_km - Decimal("5")
    if extra <= 0:
        return 0
    chargeable_km = int(extra.to_integral_value(rounding=ROUND_CEILING))
    return chargeable_km * RUPEES_PER_CHARGEABLE_KM * PAISE_PER_RUPEE
