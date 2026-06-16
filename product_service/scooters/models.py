from django.db import models


class Scooter(models.Model):
    nome = models.CharField(max_length=100)
    marca = models.CharField(max_length=100)
    preco = models.DecimalField(max_digits=10, decimal_places=2)
    bateria = models.IntegerField()
    velocidade = models.IntegerField()
    estoque = models.IntegerField()

    def __str__(self):
        return self.nome