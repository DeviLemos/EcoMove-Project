import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");

    useEffect(() => {
        carregarPedidos();
    }, []);

    function carregarPedidos() {
        api.get("/api/orders/")
            .then((response) => {
                setOrders(response.data);
            })
            .catch((error) => {
                console.log(error);
                setErro("Erro ao carregar pedidos.");
            });
    }

    function cancelarPedido(id) {
        const confirmar = window.confirm(
            "Tem certeza que deseja cancelar este pedido?"
        );

        if (!confirmar) {
            return;
        }

        setErro("");
        setMensagem("");

        api.delete(`/api/orders/${id}/`)
            .then((response) => {
                console.log("Pedido cancelado:", response.data);
                setMensagem("Pedido cancelado com sucesso.");
                carregarPedidos();
            })
            .catch((error) => {
                console.log("Erro ao cancelar pedido:", error);
                setErro("Erro ao cancelar pedido.");
            });
    }

    return (
        <div className="container">
            <h1 className="page-title">Pedidos</h1>

            <button className="btn" onClick={carregarPedidos}>
                Atualizar pedidos
            </button>

            <br />
            <br />

            {mensagem && <div className="success">{mensagem}</div>}
            {erro && <div className="error">{erro}</div>}

            {orders.length === 0 && !erro && (
                <div className="card">
                    <p>Nenhum pedido encontrado.</p>
                </div>
            )}

            <div className="grid">
                {orders.map((order) => (
                    <div className="card" key={order.id}>
                        <h2>Pedido #{order.id}</h2>

                        <p className="info">Scooter ID: {order.scooter_id}</p>
                        <p>Quantidade: {order.quantidade}</p>
                        <p>Frete: {order.tipo_frete}</p>

                        <hr />

                        <p>Valor do produto: R$ {order.valor_produto}</p>
                        <p>Valor do frete: R$ {order.valor_frete}</p>

                        <p className="price">
                            Total: R$ {order.valor_total}
                        </p>

                        <p>Status: {order.status}</p>

                        {order.status !== "CANCELADO" && (
                            <button
                                className="btn"
                                onClick={() => cancelarPedido(order.id)}
                            >
                                Cancelar pedido
                            </button>
                        )}

                        {order.status === "CANCELADO" && (
                            <p className="info">
                                Este pedido já foi cancelado.
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Orders;