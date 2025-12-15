from django.urls import path
from api.views.views import (
    admin_dashboard,
    buyer_dashboard,
    seller_dashboard,
    finance_dashboard,
)

urlpatterns = [
    path("dashboard/admin/", admin_dashboard),
    path("dashboard/buyer/", buyer_dashboard),
    path("dashboard/seller/", seller_dashboard),
    path("dashboard/finance/", finance_dashboard),
]
