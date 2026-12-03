from django.db import models

from apps.catalogue.models import City, Service


class Professional(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=120)
    role_label = models.CharField(max_length=80)
    hourly_rate_paise = models.PositiveIntegerField()
    status = models.CharField(max_length=32, default="pending")
    city = models.ForeignKey(City, on_delete=models.PROTECT)
    services = models.ManyToManyField(Service)
    public_area = models.CharField(max_length=120)
    sandbox_road_km = models.DecimalField(max_digits=6, decimal_places=1)
    years = models.PositiveSmallIntegerField(default=0)
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=0)

    def __str__(self) -> str:
        return self.name


class Customer(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=120)
    verified = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.name


class StoredQuote(models.Model):
    professional = models.ForeignKey(Professional, on_delete=models.PROTECT)
    service = models.ForeignKey(Service, on_delete=models.PROTECT)
    duration_hours = models.PositiveSmallIntegerField()
    service_fee_paise = models.PositiveIntegerField()
    commission_paise = models.PositiveIntegerField()
    travel_fee_paise = models.PositiveIntegerField()
    customer_pays_paise = models.PositiveIntegerField()
    caregiver_receives_paise = models.PositiveIntegerField()
    commission_rule_version = models.CharField(max_length=32)
    travel_rule_version = models.CharField(max_length=32)
    service_base_id = models.CharField(max_length=64)
    created_at = models.DateTimeField(auto_now_add=True)


class Booking(models.Model):
    customer = models.ForeignKey(Customer, on_delete=models.PROTECT)
    quote = models.OneToOneField(StoredQuote, on_delete=models.PROTECT)
    state = models.CharField(max_length=32)
    preferred_on = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def reference(self) -> str:
        return f"CV-{self.id:04d}"


class SandboxPayment(models.Model):
    booking = models.OneToOneField(Booking, on_delete=models.PROTECT)
    idempotency_key = models.CharField(max_length=80, unique=True)
    amount_paise = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)


class LedgerEntry(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.PROTECT)
    kind = models.CharField(max_length=32)
    amount_paise = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
