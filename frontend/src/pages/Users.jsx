import { useEffect, useState } from "react";
import api from "../services/api";

function Users() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        is_staff: false,
        is_superuser: false
    });

    const [editingUser, setEditingUser] = useState(null);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    async function loadUsers() {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/api/users/");
            const data = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setUsers(data);
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 401) {
                setError("Você precisa estar logado para acessar usuários.");
            } else if (error.response.status === 403) {
                setError("Você não tem permissão para acessar usuários.");
            } else {
                setError("Erro ao carregar usuários.");
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadUsers();
    }, []);

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });
    }

    function resetForm() {
        setForm({
            username: "",
            email: "",
            password: "",
            is_staff: false,
            is_superuser: false
        });

        setEditingUser(null);
    }

    function handleEdit(user) {
        setEditingUser(user);

        setForm({
            username: user.username || "",
            email: user.email || "",
            password: "",
            is_staff: user.is_staff || false,
            is_superuser: user.is_superuser || false
        });

        setSuccess("");
        setError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSuccess("");
        setError("");
        setSaving(true);

        const payload = {
            username: form.username,
            email: form.email,
            is_staff: form.is_staff,
            is_superuser: form.is_superuser
        };

        if (form.password.trim() !== "") {
            payload.password = form.password;
        }

        try {
            if (editingUser) {
                await api.put(`/api/users/${editingUser.id}/`, payload);
                setSuccess("Usuário atualizado com sucesso!");
            } else {
                await api.post("/api/users/", payload);
                setSuccess("Usuário cadastrado com sucesso!");
            }

            resetForm();
            await loadUsers();
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 403) {
                setError("Você não tem permissão para salvar usuários.");
            } else {
                setError("Erro ao salvar usuário. Verifique os dados informados.");
            }
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(userId) {
        const confirmDelete = window.confirm(
            "Tem certeza que deseja remover este usuário?"
        );

        if (!confirmDelete) {
            return;
        }

        setSuccess("");
        setError("");
        setDeletingId(userId);

        try {
            await api.delete(`/api/users/${userId}/`);

            setSuccess("Usuário removido com sucesso!");
            await loadUsers();
        } catch (error) {
            if (!error.response) {
                setError("Não foi possível conectar ao backend.");
            } else if (error.response.status === 403) {
                setError("Você não tem permissão para remover usuários.");
            } else {
                setError("Erro ao remover usuário.");
            }
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-yellow-400">
                    Usuários
                </h1>

                <p className="mt-2 text-slate-400">
                    Gerencie os usuários do sistema conforme as permissões do backend.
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

            <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
                <h2 className="mb-5 text-2xl font-bold text-slate-100">
                    {editingUser ? "Editar usuário" : "Cadastrar usuário"}
                </h2>

                <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Usuário
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            E-mail
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-yellow-400"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-slate-300">
                            Senha
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder={
                                editingUser
                                    ? "Deixe em branco para manter a senha atual"
                                    : "Digite a senha do usuário"
                            }
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-yellow-400"
                        />
                    </div>

                    <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300">
                        <input
                            type="checkbox"
                            name="is_staff"
                            checked={form.is_staff}
                            onChange={handleChange}
                            className="h-4 w-4"
                        />
                        Usuário staff
                    </label>

                    <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300">
                        <input
                            type="checkbox"
                            name="is_superuser"
                            checked={form.is_superuser}
                            onChange={handleChange}
                            className="h-4 w-4"
                        />
                        Administrador
                    </label>

                    <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-yellow-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving
                                ? "Salvando..."
                                : editingUser
                                    ? "Salvar alterações"
                                    : "Cadastrar usuário"}
                        </button>

                        {editingUser && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400"
                            >
                                Cancelar edição
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {loading ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Carregando usuários...
                </div>
            ) : users.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
                    Nenhum usuário cadastrado.
                </div>
            ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
                    <div className="hidden grid-cols-6 gap-4 border-b border-slate-800 bg-slate-950 px-5 py-4 text-sm font-bold text-slate-300 md:grid">
                        <span>ID</span>
                        <span>Usuário</span>
                        <span>E-mail</span>
                        <span>Staff</span>
                        <span>Admin</span>
                        <span>Ações</span>
                    </div>

                    <div className="divide-y divide-slate-800">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="grid gap-4 px-5 py-5 text-sm text-slate-300 md:grid-cols-6 md:items-center"
                            >
                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        ID:{" "}
                                    </span>
                                    #{user.id}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Usuário:{" "}
                                    </span>
                                    {user.username}
                                </div>

                                <div className="break-all">
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        E-mail:{" "}
                                    </span>
                                    {user.email || "-"}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Staff:{" "}
                                    </span>
                                    {user.is_staff ? "Sim" : "Não"}
                                </div>

                                <div>
                                    <span className="font-semibold text-slate-100 md:hidden">
                                        Admin:{" "}
                                    </span>
                                    {user.is_superuser ? "Sim" : "Não"}
                                </div>

                                <div className="flex flex-col gap-2 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(user)}
                                        className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-bold text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400"
                                    >
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(user.id)}
                                        disabled={deletingId === user.id}
                                        className="rounded-lg bg-red-500 px-3 py-2 text-sm font-bold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {deletingId === user.id
                                            ? "Removendo..."
                                            : "Remover"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

export default Users;