class EmailObserver:

    def update(self, order):

        print(
    f"[EMAIL] Pedido {order.id} criado com sucesso.",
    flush=True
)