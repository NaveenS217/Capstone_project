from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from api.models import Admin
from api.serializers import AdminSerializer


@api_view(["GET"])
def list_admin(request):
    data = Admin.objects.all()
    serializer = AdminSerializer(data, many=True)
    return Response(serializer.data)


@api_view(["POST"])
def create_admin(request):
    serializer = AdminSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def get_admin(request, pk):
    try:
        admin = Admin.objects.get(pk=pk)
    except Admin.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = AdminSerializer(admin)
    return Response(serializer.data)


@api_view(["PUT", "PATCH"])
def update_admin(request, pk):
    try:
        admin = Admin.objects.get(pk=pk)
    except Admin.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = AdminSerializer(admin, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)


@api_view(["DELETE"])
def delete_admin(request, pk):
    try:
        admin = Admin.objects.get(pk=pk)
    except Admin.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    admin.delete()
    return Response({"message": "Deleted successfully"})
