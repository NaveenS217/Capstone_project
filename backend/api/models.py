from django.db import models

class BaseDashboard(models.Model):
    kpi_key = models.CharField(max_length=50)
    kpi_value = models.IntegerField(null=True, blank=True)

    bar_label = models.CharField(max_length=50, null=True, blank=True)
    bar_value = models.IntegerField(null=True, blank=True)

    line_label = models.CharField(max_length=50, null=True, blank=True)
    line_value = models.IntegerField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        abstract = True


class Admin(BaseDashboard):
    class Meta:
        db_table = "admin"


class Buyer(BaseDashboard):
    class Meta:
        db_table = "buyer"


class Seller(BaseDashboard):
    class Meta:
        db_table = "seller"


class Finance(BaseDashboard):
    class Meta:
        db_table = "finance"
