import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function ScooterEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nome: "",
        marca: "",
        preco: "",
        bateria: "",
        velocidade: "",
        estoque: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function loadScooter() {
            try {
                const response = await api.get(`/api/scooters/${id}/`);

                setForm({
                    nome: response.data.nome || "",
                    marca: response.data.marca || "",
                    preco: response.data.preco || "",
                    bateria: response.data.bateria || "",
                    velocidade: response.data.velocidade || "",
                    estoque: response.data.estoque || ""
                });
            } catch (error) {
                setError("Erro ao carregar scooter.");
            } finally {
                setLoading(false);
            }
        }

        loadScooter();
    }, [id]);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");
        setSaving(true);

        try {
            await api.put(`/api/scooters/${id}/`, {
                nome: form.nome,
                marca: form.marca,
                preco: Number(form.preco),
                bateria: Number(form.bateria),
                velocidade: Number(form.velocidade),
                estoque: Number(form.estoque)
            });

            setSuccess("Scooter atualizada com sucesso!");

            setTimeout(() => {
                navigate("/");
            }, 700);
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 403) {
                setError("Você não tem permissão para editar scooters.");
            } else {
                setError("Erro ao atualizar scooter.");
            }
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                Carregando scooter...
            </div>
        );
    }

    return (
        <section className="mx-auto max-w-2xl">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-yellow-400">
                    Editar Scooter
                </h1>

                <p className="mt-2 text-slate-400">
                    Altere os dados da scooter selecionada.
                </p>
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

            <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Nome da scooter
                        </label>

                        <input
                            type="text"
                            name="nome"
                            value={form.nome}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Marca
                        </label>

                        <input
                            type="text"
                            name="marca"
                            value={form.marca}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Preço
                        </label>

                        <input
                            type="number"
                            name="preco"
                            value={form.preco}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Bateria
                        </label>

                        <input
                            type="number"
                            name="bateria"
                            value={form.bateria}
                            onChange={handleChange}
                            min="0"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Velocidade
                        </label>

                        <input
                            type="number"
                            name="velocidade"
                            value={form.velocidade}
                            onChange={handleChange}
                            min="0"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Estoque
                        </label>

                        <input
                            type="number"
                            name="estoque"
                            value={form.estoque}
                            onChange={handleChange}
                            min="0"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded-lg bg-yellow-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300 disabled:opacity-60"
                    >
                        {saving ? "Salvando..." : "Salvar alterações"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400"
                    >
                        Voltar
                    </button>
                </div>
            </form>
        </section>
    );
}

export default ScooterEdit;