from django.db import models

# Create your models here.

class Plataforma(models.Model):
    nombre = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.nombre


class Videojuego(models.Model):
    disponibilidadChoices = [
        ('multiplataforma', 'Multiplataforma'),
        ('exclusivo_total', 'Exclusivo total')
    ]

    titulo = models.CharField(max_length=100)
    genero = models.CharField(max_length=50)
    desarrolladora = models.CharField(max_length=100)
    anio = models.IntegerField()
    descripcion = models.TextField()
    portada = models.CharField(max_length=500, blank=True)
    disponibilidad = models.CharField(max_length=30, choices=disponibilidadChoices, default='multiplataforma')
    plataformas = models.ManyToManyField(Plataforma)

    def __str__(self):
        return self.titulo