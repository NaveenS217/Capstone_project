from django.core.management.base import BaseCommand
from api.models import Admin, Buyer, Seller, Finance

class Command(BaseCommand):
    help = "Seed dashboard data for all roles"

    def handle(self, *args, **kwargs):

        # Clear old data
        Admin.objects.all().delete()
        Buyer.objects.all().delete()
        Seller.objects.all().delete()
        Finance.objects.all().delete()

        # ========= BUYER =========
        Buyer.objects.bulk_create([
            Buyer(kpi_key="orders", kpi_value=580),
            Buyer(kpi_key="reorders", kpi_value=19),
            Buyer(kpi_key="budget_used", kpi_value=72),

            Buyer(bar_label="Jan", bar_value=20000),
            Buyer(bar_label="Feb", bar_value=40000),
            Buyer(bar_label="Mar", bar_value=60000),

            Buyer(line_label="Jan", line_value=15000),
            Buyer(line_label="Feb", line_value=30000),
            Buyer(line_label="Mar", line_value=45000),
        ])

        # ========= ADMIN =========
        Admin.objects.bulk_create([
            Admin(kpi_key="total_users", kpi_value=125),
            Admin(kpi_key="total_companies", kpi_value=35),
            Admin(kpi_key="pending_approvals", kpi_value=6),

            Admin(bar_label="Jan", bar_value=4200),
            Admin(bar_label="Feb", bar_value=3800),

            Admin(line_label="Mon", line_value=220),
            Admin(line_label="Tue", line_value=300),
        ])

        # ========= SELLER =========
        Seller.objects.bulk_create([
            Seller(kpi_key="active_products", kpi_value=320),
            Seller(kpi_key="out_of_stock", kpi_value=14),

            Seller(bar_label="Jan", bar_value=25000),
            Seller(bar_label="Feb", bar_value=31000),

            Seller(line_label="Jan", line_value=20000),
            Seller(line_label="Feb", line_value=27000),
        ])

        # ========= FINANCE =========
        Finance.objects.bulk_create([
            Finance(kpi_key="invoices", kpi_value=132),
            Finance(kpi_key="tax_paid", kpi_value=48000),

            Finance(bar_label="Jan", bar_value=18000),
            Finance(bar_label="Feb", bar_value=22000),

            Finance(line_label="Jan", line_value=15000),
            Finance(line_label="Feb", line_value=18000),
        ])

        self.stdout.write(self.style.SUCCESS("✅ Dashboard data inserted successfully"))
