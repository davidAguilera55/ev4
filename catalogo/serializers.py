from rest_framework import serializers
from .models import Videojuego, Plataforma

class PlataformaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plataforma
        fields = '__all__'


class VideojuegoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Videojuego
        fields = '__all__'

    def validate_titulo(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError('El título debe tener al menos dos caracteres')
        return value.strip()

    def validate_anio(self, value):
        if value < 1970 or value > 2030:
            raise serializers.ValidationError('El año debe estar entre 1970 y 2030')
        return value