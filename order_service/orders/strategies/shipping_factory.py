from .economic import EconomicShipping
from .express import ExpressShipping
from .premium import PremiumShipping


class ShippingFactory:

    @staticmethod
    def create(tipo):

        tipo = tipo.upper()

        if tipo == "ECONOMICO":
            return EconomicShipping()

        if tipo == "EXPRESSO":
            return ExpressShipping()

        if tipo == "PREMIUM":
            return PremiumShipping()

        raise ValueError(
            "Tipo de frete inválido"
        )