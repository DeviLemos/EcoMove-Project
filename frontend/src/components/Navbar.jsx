import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const [logado, setLogado] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        setLogado(!!token);
    }, [location]);

    function logout() {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        setLogado(false);

        alert("Você saiu do sistema.");

        navigate("/login");
    }

    return (
        <nav className="navbar">
            <span className="navbar-title">EcoMove</span>

            <Link to="/">Scooters</Link>

            {logado && (
                <>
                    <Link to="/scooters/new">Cadastrar Scooter</Link>

                    <Link to="/orders">Pedidos</Link>

                    <Link to="/payments">Pagamentos</Link>

                    <button onClick={logout}>
                        Sair
                    </button>
                </>
            )}

            {!logado && (
                <Link to="/login">Login</Link>
            )}
        </nav>
    );
}

export default Navbar;