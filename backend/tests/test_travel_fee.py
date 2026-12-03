from decimal import Decimal

import pytest

from carevia.travel import travel_fee_paise


@pytest.mark.parametrize(
    ("km", "rupees"),
    [
        ("3.0", 0),
        ("5.0", 0),
        ("5.2", 20),
        ("6.0", 20),
        ("8.4", 80),
        ("10.0", 100),
        ("15.0", 200),
    ],
)
def test_travel_fee_matches_the_spec_table(km: str, rupees: int) -> None:
    assert travel_fee_paise(Decimal(km)) == rupees * 100
