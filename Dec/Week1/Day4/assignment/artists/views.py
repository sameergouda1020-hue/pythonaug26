
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.pagination import PageNumberPagination

from django.db.models import Q
from decimal import Decimal, InvalidOperation

from .models import Artist
from .serializers import ArtistSerializer


# POST API - Create Artist
@api_view(['POST'])
def create_artist(request):
    serializer = ArtistSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# GET API - Advanced Features
@api_view(['GET'])
def get_artists(request):

    artists = Artist.objects.all()

    # 1. SEARCH FUNCTIONALITY
    search = request.query_params.get('search')

    if search:
        artists = artists.filter(
            Q(artist_name__icontains=search) |
            Q(email__icontains=search) |
            Q(category__icontains=search)
        )

    # 2. CATEGORY FILTER
    category = request.query_params.get('category')

    if category:
        artists = artists.filter(category__iexact=category)

    # 3. AVAILABILITY FILTER
    availability = request.query_params.get('is_available')

    if availability is not None:
        if availability.lower() == 'true':
            artists = artists.filter(is_available=True)
        elif availability.lower() == 'false':
            artists = artists.filter(is_available=False)
        else:
            return Response(
                {"error": "is_available must be true or false"},
                status=status.HTTP_400_BAD_REQUEST
            )

    # 4. HOURLY RATE RANGE FILTER
    min_rate = request.query_params.get('min_rate')
    max_rate = request.query_params.get('max_rate')

    try:
        min_value = Decimal(min_rate) if min_rate is not None else None
        max_value = Decimal(max_rate) if max_rate is not None else None

        if min_value is not None and max_value is not None:
            if min_value > max_value:
                return Response(
                    {"error": "Minimum rate cannot exceed maximum rate"},
                    status=status.HTTP_400_BAD_REQUEST
                )

        if min_value is not None:
            artists = artists.filter(hourly_rate__gte=min_value)

        if max_value is not None:
            artists = artists.filter(hourly_rate__lte=max_value)

    except InvalidOperation:
        return Response(
            {"error": "Enter valid hourly rate values"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # 5. SORTING FUNCTIONALITY
    sort_by = request.query_params.get('sort_by', 'artist_name')
    order = request.query_params.get('order', 'asc').lower()

    allowed_fields = [
        'artist_name',
        'hourly_rate',
        'experience',
        'rating'
    ]

    if sort_by not in allowed_fields:
        return Response(
            {"error": "Invalid sorting field"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if order not in ['asc', 'desc']:
        return Response(
            {"error": "Order must be asc or desc"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if order == 'desc':
        sort_by = '-' + sort_by

    artists = artists.order_by(sort_by, 'id')

    # 6. PAGINATION
    class ArtistPagination(PageNumberPagination):
        page_size = 10
        page_size_query_param = 'page_size'
        max_page_size = 100

    paginator = ArtistPagination()

    paginated_artists = paginator.paginate_queryset(
        artists, request
    )

    serializer = ArtistSerializer(
        paginated_artists, many=True
    )

    return paginator.get_paginated_response(serializer.data)
