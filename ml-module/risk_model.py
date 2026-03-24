from dataclasses import dataclass
from enum import Enum
from typing import Tuple


class RiskLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"


@dataclass
class RiskResult:
    level: RiskLevel
    score: float


def compute_risk(days_remaining: int, quantity: int, sales_velocity: float) -> RiskResult:
    """
    Simple rule-based risk model that mirrors the Node.js implementation.
    - High risk if days_remaining < 3 OR projected unsold stock > 50% of quantity
    - Medium risk if days_remaining < 7 OR projected unsold stock > 20% of quantity
    - Else low risk
    """
    if quantity < 0:
        raise ValueError("quantity must be non-negative")
    if sales_velocity < 0:
        raise ValueError("sales_velocity must be non-negative")

    projected_sold = sales_velocity * max(days_remaining, 0)
    unsold = quantity - projected_sold

    if days_remaining < 3 or unsold > quantity * 0.5:
        return RiskResult(level=RiskLevel.HIGH, score=0.9)
    if days_remaining < 7 or unsold > quantity * 0.2:
        return RiskResult(level=RiskLevel.MEDIUM, score=0.6)
    return RiskResult(level=RiskLevel.LOW, score=0.2)


def example_usage() -> None:
    """
    Small demo using static sample values.
    """
    samples: Tuple[Tuple[int, int, float], ...] = (
        (2, 100, 10.0),
        (5, 200, 15.0),
        (14, 50, 5.0),
    )

    for days, qty, vel in samples:
        res = compute_risk(days, qty, vel)
        print(
            f"days_remaining={days}, qty={qty}, velocity={vel} -> "
            f"level={res.level}, score={res.score}"
        )


if __name__ == "__main__":
    example_usage()

