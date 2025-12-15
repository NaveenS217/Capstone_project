from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from api.models import Seller
from api.serializers import SellerSerializer


# =====================================================
# CRUD APIs (USED FOR ADMIN / DB OPERATIONS)
# =====================================================

@api_view(["GET"])
def list_seller(request):
    data = Seller.objects.all()
    serializer = SellerSerializer(data, many=True)
    return Response(serializer.data)


@api_view(["POST"])
def create_seller(request):
    serializer = SellerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def get_seller(request, pk):
    try:
        seller = Seller.objects.get(pk=pk)
    except Seller.DoesNotExist:
        return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)

    serializer = SellerSerializer(seller)
    return Response(serializer.data)


@api_view(["PUT", "PATCH"])
def update_seller(request, pk):
    try:
        seller = Seller.objects.get(pk=pk)
    except Seller.DoesNotExist:
        return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)

    serializer = SellerSerializer(seller, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["DELETE"])
def delete_seller(request, pk):
    try:
        seller = Seller.objects.get(pk=pk)
    except Seller.DoesNotExist:
        return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)

    seller.delete()
    return Response({"message": "Deleted successfully"})
