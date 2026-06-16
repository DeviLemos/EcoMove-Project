from django.db import models


class Payment(models.Model):

    pedido_id = models.IntegerField()

    metodo = models.CharField(
        max_length=30
    )

    valor = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    status = models.CharField(
        max_length=30,
        default="PENDENTE"
    )

    criado_em = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return (
            f"{self.metodo} - {self.valor}"
        )