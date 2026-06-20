import { useEffect, useState } from "react";
import api from "../services/api";

function Payments() {
    const [payments, setPayments] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    async function loadPayments() {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/api/payments/");
            const data = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setPayments(data);
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 401 || error.response.status === 403) {
                setError("Você precisa estar logado para visualizar os pagamentos.");
            } else {
                setError("Erro ao carregar pagamentos.");
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadPayments();
    }, []);

    function formatMoney(value) {
        return Number(value).toFixed(2);
    }

    function getStatusStyle(status) {
        if (status === "ESTORNADO") {
            return "rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-300";
        }

        if (status === "APROVADO" || status === "PAGO") {
            return "rounded-full bg-green-500/10 px-3 py-1 text-xs font-bold text-green-300";
        }

        return "rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-bold text-yellow-300";
    }

    return (
        <section>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-4xl font-bold text-yellow-400">
                        Pagamentos
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Acompanhe os pagamentos gerados pelos pedidos.
                    </p>
                </div>

                <button
                    onClick={loadPayments}
                    className="w-full rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400 sm:w-auto"
                >
                    Atualizar pagamentos
                </button>
            </div>

            {error && (
                <div className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Carregando pagamentos...
                </div>
            ) : payments.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Nenhum pagamento cadastrado.
                </div>
            ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
                    <div className="hidden grid-cols-5 gap-4 border-b border-slate-800 bg-slate-950 px-5 py-4 text-sm font-bold text-slate-300 md:grid">
                        <span>ID</span>
                        <span>Pedido</span>
                        <span>Método</span>
                        <span>Valor</span>
                        <span>Status</span>
                    </div>

                    <div className="divide-y divide-slate-800">
                        {payments.map((payment) => (
                            <div
                                key={payment.id}
                                className="grid gap-4 px-5 py-5 text-sm text-slate-300 md:grid-cols-5 md:items-center"
                            >
                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        ID:{" "}
                                    </span>
                                    #{payment.id}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Pedido:{" "}
                                    </span>
                                    #{payment.pedido_id}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Método:{" "}
                                    </span>
                                    {payment.metodo_pagamento}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Valor:{" "}
                                    </span>

                                    <span className="font-bold text-yellow-400">
                                        R$ {formatMoney(payment.valor)}
                                    </span>
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Status:{" "}
                                    </span>

                                    <span className={getStatusStyle(payment.status)}>
                                        {payment.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

export default Payments;