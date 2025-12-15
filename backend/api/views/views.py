from django.http import JsonResponse
from django.db.models import Q
from api.models import Admin, Buyer, Seller, Finance


def format_response(queryset):


    # ---------- KPIs ----------
    kpis = {
        row.kpi_key: row.kpi_value
        for row in queryset
        if row.kpi_key
    }

    # ---------- MONTHLY SPEND (last 12 months max) ----------
    monthly_spend = (
        queryset
        .filter(bar_label__isnull=False)
        .exclude(bar_label__in=["Retail", "Wholesale", "Online",
                                 "Completed", "Pending", "Cancelled"])
        .order_by("created_at")
        .values("bar_label", "bar_value")
    )

    monthly_spend = [
        {"label": row["bar_label"], "value": row["bar_value"]}
        for row in monthly_spend
    ][-12:]  # limit to last 12 months

    # ---------- WEEKLY USAGE (last 4 weeks) ----------
    weekly_usage = (
        queryset
        .filter(line_label__startswith="Week")
        .order_by("created_at")
        .values("line_label", "line_value")
    )

    weekly_usage = [
        {"label": row["line_label"], "value": row["line_value"]}
        for row in weekly_usage
    ][-4:]  # last 4 weeks

    # ---------- YEARLY GROWTH ----------
    yearly_growth = (
        queryset
        .filter(bar_label__regex=r"^\d{4}$")
        .order_by("bar_label")
        .values("bar_label", "bar_value")
    )

    yearly_growth = [
        {"label": row["bar_label"], "value": row["bar_value"]}
        for row in yearly_growth
    ]

    return {
        "kpis": kpis,
        "charts": {
            "monthly_spend": monthly_spend,
            "weekly_usage": weekly_usage,
            "yearly_growth": yearly_growth
        }
    }


# ---------------- DASHBOARD ENDPOINTS ----------------

def admin_dashboard(request):
    return JsonResponse(format_response(Admin.objects.all()), safe=False)


def buyer_dashboard(request):
    return JsonResponse(format_response(Buyer.objects.all()), safe=False)


def seller_dashboard(request):
    return JsonResponse(format_response(Seller.objects.all()), safe=False)


def finance_dashboard(request):
    return JsonResponse(format_response(Finance.objects.all()), safe=False)