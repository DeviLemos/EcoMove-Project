from django.test import TestCase

from .strategies.shipping_factory import ShippingFactory


class ShippingStrategyTests(TestCase):

    def test_economic_shipping_strategy(self):
        strategy = ShippingFactory.create("ECONOMICO")

        valor = strategy.calculate()

        self.assertGreater(
            valor,
            0
        )


    def test_express_shipping_strategy(self):
        strategy = ShippingFactory.create("EXPRESSO")

        valor = strategy.calculate()

        self.assertGreater(
            valor,
            0
        )


    def test_premium_shipping_strategy(self):
        strategy = ShippingFactory.create("PREMIUM")

        valor = strategy.calculate()

        self.assertGreater(
            valor,
            0
        )