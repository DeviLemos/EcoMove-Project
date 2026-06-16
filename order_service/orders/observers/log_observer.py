class LogObserver:

    def update(self, order):

        print(
    f"[LOG] Pedido {order.id} registrado no sistema.",
    flush=True
)