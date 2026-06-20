import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [cancelingId, setCancelingId] = useState(null);

    async function loadOrders() {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/api/orders/");
            const data = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setOrders(data);
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 401 || error.response.status === 403) {
                setError("Você precisa estar logado para visualizar os pedidos.");
            } else {
                setError("Erro ao carregar pedidos.");
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadOrders();
    }, []);

    async function handleCancel(orderId) {
        const confirmCancel = window.confirm(
            "Tem certeza que deseja cancelar este pedido?"
        );

        if (!confirmCancel) {
            return;
        }

        setSuccess("");
        setError("");
        setCancelingId(orderId);

        try {
            await api.delete(`/api/orders/${orderId}/`);

            setSuccess("Pedido cancelado com sucesso!");
            await loadOrders();
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 404) {
                setError("Pedido não encontrado.");
            } else {
                setError("Erro ao cancelar pedido.");
            }
        } finally {
            setCancelingId(null);
        }
    }

    function formatMoney(value) {
        return Number(value).toFixed(2);
    }

    return (
        <section>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-4xl font-bold text-yellow-400">
                        Pedidos
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Visualize os pedidos realizados e cancele quando necessário.
                    </p>
                </div>

                <button
                    onClick={loadOrders}
                    className="w-full rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400 sm:w-auto"
                >
                    Atualizar pedidos
                </button>
            </div>

            {error && (
                <div className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-6 rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-300">
                    {success}
                </div>
            )}

            {loading ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Carregando pedidos...
                </div>
            ) : orders.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Nenhum pedido cadastrado.
                </div>
            ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
                    <div className="hidden grid-cols-7 gap-4 border-b border-slate-800 bg-slate-950 px-5 py-4 text-sm font-bold text-slate-300 md:grid">
                        <span>ID</span>
                        <span>Scooter</span>
                        <span>Qtd.</span>
                        <span>Frete</span>
                        <span>Total</span>
                        <span>Status</span>
                        <span>Ações</span>
                    </div>

                    <div className="divide-y divide-slate-800">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="grid gap-4 px-5 py-5 text-sm text-slate-300 md:grid-cols-7 md:items-center"
                            >
                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        ID:{" "}
                                    </span>
                                    #{order.id}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Scooter:{" "}
                                    </span>
                                    {order.scooter_id}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Quantidade:{" "}
                                    </span>
                                    {order.quantidade}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Frete:{" "}
                                    </span>
                                    {order.tipo_frete}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Total:{" "}
                                    </span>
                                    <span className="font-bold text-yellow-400">
                                        R$ {formatMoney(order.valor_total)}
                                    </span>
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Status:{" "}
                                    </span>

                                    <span
                                        className={
                                            order.status === "CANCELADO"
                                                ? "rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-300"
                                                : "rounded-full bg-green-500/10 px-3 py-1 text-xs font-bold text-green-300"
                                        }
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div>
                                    {order.status === "CANCELADO" ? (
                                        <span className="text-slate-500">
                                            Cancelado
                                        </span>
                                    ) : (
                                        <button
                                            onClick={() => handleCancel(order.id)}
                                            disabled={cancelingId === order.id}
                                            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {cancelingId === order.id
                                                ? "Cancelando..."
                                                : "Cancelar"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

export default Orders;