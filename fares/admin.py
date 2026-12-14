from django.contrib import admin
from .models import Fare, MpesaTransaction, ContactMessage


@admin.register(Fare)
class FareAdmin(admin.ModelAdmin):
    list_display = ('origin', 'destination', 'amount')
    search_fields = ('origin', 'destination')
    list_filter = ('origin',)


@admin.register(MpesaTransaction)
class MpesaTransactionAdmin(admin.ModelAdmin):
    list_display = ('phone_number', 'transaction_code', 'amount', 'date')
    search_fields = ('phone_number', 'transaction_code')
    list_filter = ('date',)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'date')
    search_fields = ('name', 'email', 'subject')
    list_filter = ('date',)


admin.site.site_header = "Nauli Kenya Administration"
admin.site.site_title = "Nauli Kenya Admin"
admin.site.index_title = "Welcome to Nauli Kenya Dashboard"