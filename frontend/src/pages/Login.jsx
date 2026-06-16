import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [erro, setErro] = useState("");

    const navigate = useNavigate();

    function fazerLogin(event) {
        event.preventDefault();

        setErro("");

        api.post("/api/token/", {
            username: username,
            password: password
        })
        .then((response) => {
            localStorage.setItem("access_token", response.data.access);
            localStorage.setItem("refresh_token", response.data.refresh);

            alert("Login realizado com sucesso!");

            navigate("/");
        })
        .catch((error) => {
            console.log(error);
            setErro("Usuário ou senha inválidos.");
        });
    }

    return (
        <div className="container">
            <div className="card form-card">
                <h1 className="page-title">Login</h1>

                <p className="info">
                    Acesse o sistema para visualizar pedidos e pagamentos.
                </p>

                {erro && <div className="error">{erro}</div>}

                <form onSubmit={fazerLogin}>
                    <div className="form-group">
                        <label>Usuário</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Digite seu usuário"
                        />
                    </div>

                    <div className="form-group">
                        <label>Senha</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Digite sua senha"
                        />
                    </div>

                    <button className="btn" type="submit">
                        Entrar
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;