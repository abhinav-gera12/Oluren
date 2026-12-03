from django.http import HttpResponseNotAllowed, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_POST
import json

from apps.catalogue.models import City, Service
from apps.marketplace.booking_flow import BookingError, booking_payload, confirm_sandbox_payment, decide_booking, open_booking
from apps.marketplace.models import Booking, Customer, Professional, StoredQuote
from apps.marketplace.services import issue_quote, quote_payload, seed_catalogue


def _preferred_on(value):
    if value in (None, ""):
        return None
    from datetime import date

    return date.fromisoformat(str(value))


def _body(request) -> dict:
    import json

    try:
        return json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return {}


def _error(error: BookingError):
    return JsonResponse({"error": {"code": error.code, "message": error.message}}, status=error.status)


@require_GET
def catalogue(request):
    seed_catalogue()
    return JsonResponse(
        {
            "cities": list(City.objects.filter(active=True).order_by("id").values("code", "name")),
            "services": list(Service.objects.filter(active=True).order_by("id").values("code", "name")),
        }
    )


@require_GET
def professionals(request):
    seed_catalogue()
    city_name = request.GET.get("city", "")
    service_code = request.GET.get("service", "")
    people = Professional.objects.filter(status="approved", city__name=city_name, city__active=True)
    if service_code:
        people = people.filter(services__code=service_code, services__active=True)
    payload = [
        {
            "id": person.slug,
            "name": person.name,
            "role": person.role_label,
            "hourly_rate_paise": person.hourly_rate_paise,
            "public_area": person.public_area,
            "road_distance_km": str(person.sandbox_road_km),
            "years": person.years,
            "rating": str(person.rating),
            "service_codes": list(person.services.filter(active=True).values_list("code", flat=True)),
        }
        for person in people.distinct()
    ]
    return JsonResponse({"professionals": payload})


@csrf_exempt
@require_POST
def create_quote(request):
    seed_catalogue()
    body = json.loads(request.body or "{}")
    if "customer_pays_paise" in body or "travel_fee_paise" in body or "service_fee_paise" in body:
        return JsonResponse({"error": "the server prices the visit"}, status=400)
    try:
        professional = Professional.objects.get(slug=body["professional_id"])
        service = Service.objects.get(code=body["service_code"], active=True)
        duration = int(body["duration_hours"])
        quote = issue_quote(professional=professional, service=service, duration_hours=duration)
    except (KeyError, Professional.DoesNotExist, Service.DoesNotExist, ValueError, PermissionError) as error:
        return JsonResponse({"error": str(error)}, status=400)
    return JsonResponse(quote_payload(quote), status=201)


@csrf_exempt
@require_POST
def create_booking(request):
    seed_catalogue()
    body = _body(request)
    try:
        preferred_on = _preferred_on(body.get("preferred_on"))
    except ValueError:
        return JsonResponse({"error": {"code": "invalid_date", "message": "The visit date must be YYYY-MM-DD."}}, status=400)
    try:
        quote = StoredQuote.objects.select_related("professional", "service").get(pk=body["quote_id"])
        customer = Customer.objects.get(slug=body["customer_id"])
        booking = open_booking(quote=quote, customer=customer, preferred_on=preferred_on)
    except (KeyError, StoredQuote.DoesNotExist, Customer.DoesNotExist, TypeError, ValueError):
        return JsonResponse({"error": {"code": "invalid_booking", "message": "Quote and verified customer are required."}}, status=400)
    except BookingError as error:
        return _error(error)
    return JsonResponse(booking_payload(booking), status=201)


@csrf_exempt
@require_POST
def confirm_payment(request):
    seed_catalogue()
    body = _body(request)
    try:
        booking = Booking.objects.select_related("quote", "quote__professional", "quote__service", "customer").get(pk=body["booking_id"])
        payment = confirm_sandbox_payment(booking=booking, idempotency_key=str(body["idempotency_key"]))
    except (KeyError, Booking.DoesNotExist, TypeError):
        return JsonResponse({"error": {"code": "invalid_payment", "message": "Booking and idempotency key are required."}}, status=400)
    except BookingError as error:
        return _error(error)
    booking.refresh_from_db()
    return JsonResponse({"payment_id": payment.id, "booking": booking_payload(booking)})


@csrf_exempt
@require_POST
def accept_booking(request, booking_id: int):
    return _answer(request, booking_id, "professional_accepted")


@csrf_exempt
@require_POST
def decline_booking(request, booking_id: int):
    return _answer(request, booking_id, "professional_declined")


def _answer(request, booking_id: int, event: str):
    seed_catalogue()
    body = _body(request)
    try:
        booking = Booking.objects.select_related("quote__professional", "quote__service", "customer").get(pk=booking_id)
        booking = decide_booking(booking=booking, professional_slug=body["professional_id"], event=event)
    except (KeyError, Booking.DoesNotExist):
        return JsonResponse({"error": {"code": "invalid_booking", "message": "Booking was not found."}}, status=404)
    except BookingError as error:
        return _error(error)
    return JsonResponse(booking_payload(booking))


@require_GET
def list_bookings(request):
    seed_catalogue()
    bookings = Booking.objects.select_related("quote__professional", "quote__service", "customer").order_by("-id")
    state = request.GET.get("state")
    if state:
        bookings = bookings.filter(state=state)
    professional = request.GET.get("professional_id")
    if professional:
        bookings = bookings.filter(quote__professional__slug=professional)
    return JsonResponse({"bookings": [booking_payload(booking) for booking in bookings]})


@csrf_exempt
def bookings_collection(request):
    if request.method == "GET":
        return list_bookings(request)
    if request.method == "POST":
        return create_booking(request)
    return HttpResponseNotAllowed(["GET", "POST"])
