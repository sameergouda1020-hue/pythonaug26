
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token

from .models import UserProfile
from .serializers import RegisterSerializer, UserProfileSerializer


# 1. REGISTER API
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()

        # Create UserProfile automatically
        UserProfile.objects.create(user=user)

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Registration successful",
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }, status=status.HTTP_201_CREATED)

    return Response({
        "message": "Registration failed",
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


# 2. LOGIN API
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({
            "message": "Username and password are required"
        }, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(
        username=username,
        password=password
    )

    if user is not None:
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Login successful",
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }, status=status.HTTP_200_OK)

    return Response({
        "message": "Invalid username or password"
    }, status=status.HTTP_401_UNAUTHORIZED)


# 3. PROFILE API
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):

    user = request.user

    # Get or create profile
    user_profile, created = UserProfile.objects.get_or_create(
        user=user
    )

    profile_serializer = UserProfileSerializer(user_profile)

    return Response({
        "message": "Profile fetched successfully",
        "username": user.username,
        "email": user.email,
        "profile": profile_serializer.data
    }, status=status.HTTP_200_OK)


# 4. UPDATE PROFILE API
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_user_profile(request, user_id):

    # Only allow users to update their own profile
    if request.user.id != user_id:
        return Response({
            "message": "Not allowed to edit other user profile"
        }, status=status.HTTP_403_FORBIDDEN)

    try:
        user_profile = UserProfile.objects.get(user=request.user)

    except UserProfile.DoesNotExist:
        return Response({
            "message": "User profile not found"
        }, status=status.HTTP_404_NOT_FOUND)

    serializer = UserProfileSerializer(
        user_profile,
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message": "Profile updated successfully",
            "profile": serializer.data
        }, status=status.HTTP_200_OK)

    return Response({
        "message": "Profile update failed",
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


# 5. LOGOUT API
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):

    request.user.auth_token.delete()

    return Response({
        "message": "Logout successful"
    }, status=status.HTTP_200_OK)
