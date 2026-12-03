class InvalidTransition(Exception):
    pass


_TRANSITIONS: dict[tuple[str, str], str] = {
    ("QUOTED", "start_payment"): "PAYMENT_PENDING",
    ("PAYMENT_PENDING", "payment_confirmed"): "PAID",
    ("PAYMENT_PENDING", "payment_expired"): "EXPIRED",
    ("PAID", "professional_accepted"): "ACCEPTED",
    ("PAID", "professional_declined"): "DECLINED",
    ("ACCEPTED", "started_out"): "EN_ROUTE",
    ("EN_ROUTE", "checked_in"): "ARRIVED",
    ("ARRIVED", "care_started"): "IN_PROGRESS",
    ("IN_PROGRESS", "care_finished"): "COMPLETED",
    ("ACCEPTED", "customer_cancelled"): "CANCELLED_BY_CUSTOMER",
    ("EN_ROUTE", "customer_cancelled"): "CANCELLED_BY_CUSTOMER",
    ("ACCEPTED", "professional_cancelled"): "CANCELLED_BY_PROVIDER",
    ("COMPLETED", "dispute_opened"): "DISPUTED",
    ("DECLINED", "refund_recorded"): "REFUNDED",
}


def transition(state: str, event: str) -> str:
    try:
        return _TRANSITIONS[(state, event)]
    except KeyError as error:
        raise InvalidTransition(f"{state} cannot accept {event}") from error
