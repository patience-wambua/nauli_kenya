from django.db import models


class Fare(models.Model):
    origin = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    amount = models.DecimalField(max_digits=10, decimal_places=2)

    def _str_(self):
        return f"{self.origin} to {self.destination}"


class MpesaTransaction(models.Model):
    phone_number = models.CharField(max_length=15)
    transaction_code = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    date = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return self.transaction_code


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    date = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return self.subject