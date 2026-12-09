from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import VideojuegoLista, VideojuegoDetalle, PlataformaViewSet

router = DefaultRouter()
router.register('plataformas', PlataformaViewSet, basename='plataformas')

urlpatterns = [
    path('videojuegos/', VideojuegoLista.as_view()),
    path('videojuegos/<int:pk>/', VideojuegoDetalle.as_view()),
    path('', include(router.urls)),
]