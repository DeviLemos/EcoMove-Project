import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await api.post("/api/token/", {
                username,
                password
            });

            localStorage.setItem("access_token", response.data.access);
            localStorage.setItem("refresh_token", response.data.refresh);

            const userResponse = await api.get("/api/me/");
            localStorage.setItem("user", JSON.stringify(userResponse.data));

            setSuccess("Login realizado com sucesso!");

            setTimeout(() => {
                navigate("/");
            }, 600);
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend. Verifique se o Docker está rodando.");
            } else if (error.response.status === 401) {
                setError("Usuário ou senha inválidos.");
            } else {
                setError("Erro ao realizar login. Tente novamente.");
            }
    } finally {
            setLoading(false);
        }
    }

    return (
        <section className="flex min-h-[70vh] items-center justify-center">
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-yellow-400">
                        Login
                    </h1>

                    <p className="mt-3 text-sm text-slate-400">
                        Acesse sua conta para utilizar as funcionalidades protegidas.
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-300">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Usuário
                        </label>

                        <input
                            type="text"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="Digite seu usuário"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Senha
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Digite sua senha"
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-yellow-400 px-4 py-3 font-bold text-slate-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Entrando..." : "Entrar"}
                    </button>
                </form>

                <div className="mt-6 rounded-lg bg-slate-950 p-4 text-sm text-slate-400">
                    <p className="font-semibold text-slate-300">
                        Usuário de teste:
                    </p>

                    <p className="mt-1">
                        Usuário: <span className="text-yellow-400">gabriel</span>
                    </p>

                    <p>
                        Senha: <span className="text-yellow-400">123456</span>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Login;