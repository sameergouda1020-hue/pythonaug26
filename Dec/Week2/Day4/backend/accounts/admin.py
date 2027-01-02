
from django.contrib import admin
from .models import UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'gender',
        'phone',
        'city',
        'district',
        'state',
        'country'
    )

    search_fields = (
        'user__username',
        'user__email',
        'phone',
        'city'
    )

    list_filter = (
        'gender',
        'state',
        'country'
    )
