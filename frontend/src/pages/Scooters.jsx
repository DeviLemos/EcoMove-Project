import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Scooters() {
    const navigate = useNavigate();

    const [scooters, setScooters] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [shippingTypes, setShippingTypes] = useState({});
    const [paymentMethods, setPaymentMethods] = useState({});
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [buyingId, setBuyingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;
    const isAdmin = user?.is_staff || user?.is_superuser;

    async function loadScooters() {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/api/scooters/");
            const data = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setScooters(data);
        } catch (error) {
            setError("Erro ao carregar scooters.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadScooters();
    }, []);

    function getQuantity(scooterId) {
        return quantities[scooterId] || 1;
    }

    function getShippingType(scooterId) {
        return shippingTypes[scooterId] || "economico";
    }

    function getPaymentMethod(scooterId) {
        return paymentMethods[scooterId] || "cartao";
    }

    async function handleBuy(scooter) {
        const token = localStorage.getItem("access_token");

        if (!token) {
            navigate("/login");
            return;
        }

        setSuccess("");
        setError("");
        setBuyingId(scooter.id);

        try {
            await api.post("/api/orders/", {
                scooter_id: scooter.id,
                quantidade: Number(getQuantity(scooter.id)),
                tipo_frete: getShippingType(scooter.id),
                metodo_pagamento: getPaymentMethod(scooter.id)
            });

            setSuccess("Pedido criado com sucesso!");
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 401 || error.response.status === 403) {
                setError("Você não tem permissão para realizar essa operação.");
            } else {
                setError("Erro ao criar pedido.");
            }
        } finally {
            setBuyingId(null);
        }
    }

    async function handleDelete(scooterId) {
    const confirmDelete = window.confirm(
        "Tem certeza que deseja remover esta scooter?"
    );

    if (!confirmDelete) {
        return;
    }

    setSuccess("");
    setError("");
    setDeletingId(scooterId);

    try {
        await api.delete(`/api/scooters/${scooterId}/`);

        setSuccess("Scooter removida com sucesso!");
        await loadScooters();
    } catch (error) {
        if (!error.response) {
            setError("Não foi possível conectar ao backend.");
        } else if (error.response.status === 403) {
            setError("Você não tem permissão para remover scooters.");
        } else {
            setError("Erro ao remover scooter.");
        }
    } finally {
        setDeletingId(null);
    }
}
    
    return (
        <section>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-4xl font-bold text-yellow-400">
                        Scooters Disponíveis
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Escolha uma scooter elétrica e realize seu pedido.
                    </p>
                </div>

                <button
                    onClick={() => loadScooters()}
                    className="w-full rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400 sm:w-auto"
                >
                    Atualizar lista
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
                    Carregando scooters...
                </div>
            ) : scooters.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Nenhuma scooter cadastrada.
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {scooters.map((scooter) => (
                        <article
                            key={scooter.id}
                            className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
                        >
                            <div className="mb-5">
                                <h2 className="text-2xl font-bold text-slate-100">
                                    {scooter.nome}
                                </h2>

                                <p className="mt-1 text-sm text-slate-400">
                                    Marca: {scooter.marca}
                                </p>
                            </div>

                            <div className="mb-5 space-y-2 text-sm text-slate-300">
                                <p>
                                    <span className="font-semibold text-slate-100">
                                        Preço:
                                    </span>{" "}
                                    <span className="text-yellow-400">
                                        R$ {Number(scooter.preco).toFixed(2)}
                                    </span>
                                </p>

                                <p>
                                    <span className="font-semibold text-slate-100">
                                        Bateria:
                                    </span>{" "}
                                    {scooter.bateria} km
                                </p>

                                <p>
                                    <span className="font-semibold text-slate-100">
                                        Velocidade:
                                    </span>{" "}
                                    {scooter.velocidade} km/h
                                </p>

                                <p>
                                    <span className="font-semibold text-slate-100">
                                        Estoque:
                                    </span>{" "}
                                    {scooter.estoque}
                                </p>
                            </div>

                            <div className="mt-auto space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-300">
                                        Quantidade
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        value={getQuantity(scooter.id)}
                                        onChange={(event) =>
                                            setQuantities({
                                                ...quantities,
                                                [scooter.id]: event.target.value
                                            })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-yellow-400"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-300">
                                        Frete
                                    </label>

                                    <select
                                        value={getShippingType(scooter.id)}
                                        onChange={(event) =>
                                            setShippingTypes({
                                                ...shippingTypes,
                                                [scooter.id]: event.target.value
                                            })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-yellow-400"
                                    >
                                        <option value="economico">Econômico</option>
                                        <option value="expresso">Expresso</option>
                                        <option value="premium">Premium</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-300">
                                        Pagamento
                                    </label>

                                    <select
                                        value={getPaymentMethod(scooter.id)}
                                        onChange={(event) =>
                                            setPaymentMethods({
                                                ...paymentMethods,
                                                [scooter.id]: event.target.value
                                            })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-yellow-400"
                                    >
                                        <option value="cartao">Cartão</option>
                                        <option value="pix">Pix</option>
                                        <option value="boleto">Boleto</option>
                                    </select>
                                </div>

                                <button
                                    onClick={() => handleBuy(scooter)}
                                    disabled={buyingId === scooter.id}
                                    className="w-full rounded-lg bg-yellow-400 px-4 py-3 font-bold text-slate-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {buyingId === scooter.id
                                        ? "Comprando..."
                                        : "Comprar"}
                                </button>
                                        
                                    {isAdmin && (
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/scooters/${scooter.id}/edit`)}
                                                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-bold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400"
                                            >
                                                Editar
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(scooter.id)}
                                                disabled={deletingId === scooter.id}
                                                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {deletingId === scooter.id ? "Removendo..." : "Remover"}
                                            </button>
                                        </div>
                                    )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Scooters;