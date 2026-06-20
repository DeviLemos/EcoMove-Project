import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const [isLogged, setIsLogged] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        const storedUser = localStorage.getItem("user");

        setIsLogged(!!token);

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            setUser(null);
        }
    }, [location]);

    const isAdmin = user?.is_staff || user?.is_superuser;

    function handleLogout() {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");

        setIsLogged(false);
        setUser(null);

        navigate("/login");
    }

    return (
        <header className="border-b border-slate-800 bg-slate-900">
            <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <Link
                    to="/"
                    className="text-2xl font-bold text-yellow-400"
                >
                    EcoMove
                </Link>

                <div className="flex flex-wrap items-center gap-3">
                    <Link
                        to="/"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-yellow-400"
                    >
                        Scooters
                    </Link>

                    {isLogged && isAdmin && (
                        <>
                            <Link
                                to="/scooters/new"
                                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-yellow-400"
                            >
                                Cadastrar Scooter
                            </Link>

                            <Link
                                to="/users"
                                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-yellow-400"
                            >
                                Usuários
                            </Link>
                        </>
                    )}

                    {isLogged && (
                        <>
                            <Link
                                to="/orders"
                                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-yellow-400"
                            >
                                Pedidos
                            </Link>

                            <Link
                                to="/payments"
                                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-yellow-400"
                            >
                                Pagamentos
                            </Link>
                        </>
                    )}

                    {!isLogged ? (
                        <Link
                            to="/login"
                            className="rounded-lg bg-yellow-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-yellow-300"
                        >
                            Login
                        </Link>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400"
                        >
                            Sair
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;