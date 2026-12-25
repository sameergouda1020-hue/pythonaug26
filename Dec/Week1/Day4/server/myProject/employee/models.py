from django.db import models

# Create your models here.
class Employee(models.Model):

    class Gender(models.TextChoices):
        MALE = 'male'
        FEMALE = 'female'
        OTHER = 'other'

    name = models.CharField(max_length=50)
    age = models.IntegerField()
    salary = models.FloatField()
    city = models.CharField(max_length=100)
    gender = models.CharField(
        choices =Gender.choices,
        default=Gender.OTHER
    )

    def __str__(self):
        return self.name