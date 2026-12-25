from django.db import models


class Artist(models.Model):

    artist_name = models.CharField(max_length=100)
    age = models.IntegerField()
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    bio = models.TextField()
    experience = models.FloatField()

    hourly_rate = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    category = models.CharField(max_length=100)
    is_available = models.BooleanField(default=True)
    joining_date = models.DateField()
    portfolio_url = models.URLField()
    total_projects = models.PositiveIntegerField(default=0)
    rating = models.FloatField(default=0.0)

    def __str__(self):
        return self.artist_name