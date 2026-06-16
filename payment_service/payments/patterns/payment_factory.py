from .pix_payment import PixPayment
from .card_payment import CardPayment
from .boleto_payment import BoletoPayment


class PaymentFactory:

    @staticmethod
    def create_payment(metodo):

        metodo = metodo.upper()

        if metodo == "PIX":
            return PixPayment()

        if metodo == "CARTAO":
            return CardPayment()

        if metodo == "BOLETO":
            return BoletoPayment()

        raise ValueError("Método inválido")