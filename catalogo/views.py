from django.shortcuts import render
from rest_framework import generics, mixins, viewsets
from rest_framework.permissions import BasePermission, SAFE_METHODS
from .models import Videojuego, Plataforma
from .serializers import VideojuegoSerializer, PlataformaSerializer

# Create your views here.

class SoloAdminEscritura(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.is_staff


class VideojuegoLista(mixins.ListModelMixin, mixins.CreateModelMixin, generics.GenericAPIView):
    queryset = Videojuego.objects.all()
    serializer_class = VideojuegoSerializer
    permission_classes = [SoloAdminEscritura]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)


class VideojuegoDetalle(generics.RetrieveUpdateDestroyAPIView):
    queryset = Videojuego.objects.all()
    serializer_class = VideojuegoSerializer
    permission_classes = [SoloAdminEscritura]


class PlataformaViewSet(viewsets.ModelViewSet):
    queryset = Plataforma.objects.all()
    serializer_class = PlataformaSerializer
    permission_classes = [SoloAdminEscritura]
