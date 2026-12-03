from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("marketplace", "0002_customer_booking_ledgerentry_sandboxpayment"),
    ]

    operations = [
        migrations.AddField(
            model_name="booking",
            name="preferred_on",
            field=models.DateField(blank=True, null=True),
        ),
    ]
