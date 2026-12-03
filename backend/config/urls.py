from django.contrib import admin
from django.urls import path

from apps.marketplace.views import (
    accept_booking,
    bookings_collection,
    catalogue,
    confirm_payment,
    create_quote,
    decline_booking,
    professionals,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/catalogue", catalogue),
    path("api/professionals", professionals),
    path("api/quotes", create_quote),
    path("api/bookings", bookings_collection),
    path("api/bookings/<int:booking_id>/accept", accept_booking),
    path("api/bookings/<int:booking_id>/decline", decline_booking),
    path("api/payments/sandbox/confirm", confirm_payment),
]
