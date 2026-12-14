from django.shortcuts import render
from django.http import JsonResponse
from .models import Fare, MpesaTransaction, ContactMessage

FARES = {
    "Nairobi-Thika": { "km": 45, "matatu": 150, "taxi": 2500, "time": "1 h 15 min" },
    "Nairobi-Naivasha": { "km": 90, "matatu": 400, "taxi": 4500, "time": "1 h 45 min" },
    "Nairobi-Nakuru": { "km": 160, "matatu": 600, "taxi": 7000, "time": "2 h 30 min" },
    "Nairobi-Nyeri": { "km": 150, "matatu": 600, "taxi": 6500, "time": "2 h 30 min" },
    "Nairobi-Eldoret": { "km": 310, "matatu": 1000, "taxi": 12000, "time": "5 h" },
    "Nairobi-Kisumu": { "km": 340, "matatu": 1300, "taxi": 14000, "time": "5 h 30 min" },
    "Nairobi-Mombasa": { "km": 480, "matatu": 1500, "taxi": 18000, "time": "8 h" },
    "Nakuru-Eldoret": { "km": 150, "matatu": 600, "taxi": 6500, "time": "2 h 30 min" },
    "Nakuru-Kisumu": { "km": 180, "matatu": 700, "taxi": 7500, "time": "3 h" },
    "Kisumu-Eldoret": { "km": 140, "matatu": 600, "taxi": 6000, "time": "2 h 30 min" }
}

def home(request):
    return render(request, "index.html")

def estimate(request):
    key = f"{request.GET.get('from')}-{request.GET.get('to')}"
    data = FARES.get(key)
    if not data:
        return JsonResponse({"error": "Route not found"}, status=404)
    return JsonResponse(data)


def about(request):
    return render(request, "about.html")

def contact(request):
    return render(request, "contact.html")

def routes(request):
    return render(request, "routes.html", {"fares": FARES})


def dashboard(request):
    total_fares = Fare.objects.count()
    total_transactions = MpesaTransaction.objects.count()
    total_messages = ContactMessage.objects.count()

    recent_transactions = MpesaTransaction.objects.order_by('-date')[:5]

    return render(request, "dashboard.html", {
        "total_fares": total_fares,
        "total_transactions": total_transactions,
        "total_messages": total_messages,
        "recent_transactions": recent_transactions,
    })

    return render(request, "dashboard.html", {
        "total_fares": total_fares,
        "total_transactions": total_transactions,
        "total_messages": total_messages,
    })