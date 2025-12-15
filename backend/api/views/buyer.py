from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from api.models import Buyer
from api.serializers import BuyerSerializer


@api_view(["GET"])
def list_buyer(request):
    data = Buyer.objects.all()
    serializer = BuyerSerializer(data, many=True)
    return Response(serializer.data)


@api_view(["POST"])
def create_buyer(request):
    serializer = BuyerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def get_buyer(request, pk):
    try:
        buyer = Buyer.objects.get(pk=pk)
    except Buyer.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = BuyerSerializer(buyer)
    return Response(serializer.data)


@api_view(["PUT", "PATCH"])
def update_buyer(request, pk):
    try:
        buyer = Buyer.objects.get(pk=pk)
    except Buyer.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = BuyerSerializer(buyer, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)


@api_view(["DELETE"])
def delete_buyer(request, pk):
    try:
        buyer = Buyer.objects.get(pk=pk)
    except Buyer.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    buyer.delete()
    return Response({"message": "Deleted successfully"})
