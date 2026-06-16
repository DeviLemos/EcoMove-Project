class StockObserver:

    def update(self, order):

        print(
    f"[ESTOQUE] Atualizando estoque da scooter {order.scooter_id}.",
    flush=True
)