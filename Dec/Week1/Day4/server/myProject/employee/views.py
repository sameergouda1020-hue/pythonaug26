from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from.serilizer import EmployeeSerializer
from.models import Employee
from rest_framework.pagination import LimitOffsetPagination


# Create your views here.

@api_view(['POST'])
def create_employee(request):

    ser = EmployeeSerializer(data = request.data)

    if ser.is_valid():
        ser.save()

        return Response({
            'status':True,
            'message':"Employee Added successfully",
            'employee':ser.data
        })
    return Response({
        'status':False,
        'message':"Employee not added",
        'error': ser.errors
    })


@api_view(['GET'])
def grt_employee(request):

    res = Employee.objects.all()

    search = request.query_params.get("search")

    if search:
        res= res.filter(name__icontains=search) | res.filter(city__icontains = search)

    gender = request.query_params.get("gender")

    if gender:
          res = res.filter(gender__iexact = gender)

    paginatoe = LimitOffsetPagination()
    paginatoe.default_limit(10)
    paginatoe.max_limit(100)

    Employee_paginate = paginator.paginate_queryset(res , request)
    final_res = EmployeeSerializer(res, many = True)
    return Response({
        'status': True,
        'message':"employee data sucessfully get",
        'data': final_res.data
            
    })

