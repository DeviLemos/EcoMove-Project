import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ScooterCreate() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nome: "",
        marca: "",
        preco: "",
        bateria: "",
        velocidade: "",
        estoque: ""
    });

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSuccess("");
        setError("");
        setLoading(true);

        try {
            await api.post("/api/scooters/", {
                nome: form.nome,
                marca: form.marca,
                preco: Number(form.preco),
                bateria: Number(form.bateria),
                velocidade: Number(form.velocidade),
                estoque: Number(form.estoque)
            });

            setSuccess("Scooter cadastrada com sucesso!");

            setForm({
                nome: "",
                marca: "",
                preco: "",
                bateria: "",
                velocidade: "",
                estoque: ""
            });

            setTimeout(() => {
                navigate("/");
            }, 800);
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 401) {
                setError("Você precisa estar logado para cadastrar scooters.");
            } else if (error.response.status === 403) {
                setError("Você não tem permissão para cadastrar scooters.");
            } else {
                setError("Erro ao cadastrar scooter. Verifique os dados informados.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="mx-auto max-w-2xl">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-yellow-400">
                    Cadastrar Scooter
                </h1>

                <p className="mt-2 text-slate-400">
                    Preencha os dados abaixo para adicionar uma nova scooter ao catálogo.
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
                            placeholder="Ex: EcoMove Urban"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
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
                            placeholder="Ex: EcoMove"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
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
                            placeholder="Ex: 6149.90"
                            min="0"
                            step="0.01"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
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
                            placeholder="Ex: 45"
                            min="0"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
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
                            placeholder="Ex: 25"
                            min="0"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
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
                            placeholder="Ex: 10"
                            min="0"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
                        />
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-yellow-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Cadastrando..." : "Cadastrar scooter"}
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

export default ScooterCreate;