from django.db import models


class Order(models.Model):

    scooter_id = models.IntegerField()

    quantidade = models.IntegerField(
        default=1
    )

    valor_produto = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    valor_frete = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    valor_total = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    tipo_frete = models.CharField(
        max_length=20
    )

    status = models.CharField(
        max_length=30,
        default="CRIADO"
    )

    criado_em = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"Pedido {self.id}"