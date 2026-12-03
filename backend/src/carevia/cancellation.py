from dataclasses import dataclass

from carevia.quote import Quote


@dataclass(frozen=True)
class Settlement:
    customer_refund_paise: int
    caregiver_paise: int
    platform_paise: int


def cancellation_settlement(quote: Quote, *, hours_before_start: int, en_route: bool) -> Settlement:
    """Settle a customer cancellation. The visit was not completed."""
    service = quote.service_fee_paise
    travel = quote.travel_fee_paise
    half_service = service // 2
    retained_service = service - half_service
    if en_route:
        return Settlement(
            customer_refund_paise=half_service,
            caregiver_paise=travel,
            platform_paise=retained_service,
        )
    if hours_before_start > 24:
        return Settlement(
            customer_refund_paise=service + travel,
            caregiver_paise=0,
            platform_paise=0,
        )
    return Settlement(
        customer_refund_paise=half_service + travel,
        caregiver_paise=0,
        platform_paise=retained_service,
    )
