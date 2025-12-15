from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from api.models import Finance
from api.serializers import FinanceSerializer


@api_view(["GET"])
def list_finance(request):
    data = Finance.objects.all()
    serializer = FinanceSerializer(data, many=True)
    return Response(serializer.data)


@api_view(["POST"])
def create_finance(request):
    serializer = FinanceSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def get_finance(request, pk):
    try:
        finance = Finance.objects.get(pk=pk)
    except Finance.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = FinanceSerializer(finance)
    return Response(serializer.data)


@api_view(["PUT", "PATCH"])
def update_finance(request, pk):
    try:
        finance = Finance.objects.get(pk=pk)
    except Finance.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = FinanceSerializer(finance, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)


@api_view(["DELETE"])
def delete_finance(request, pk):
    try:
        finance = Finance.objects.get(pk=pk)
    except Finance.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    finance.delete()
    return Response({"message": "Deleted successfully"})
