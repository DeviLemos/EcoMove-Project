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

    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");

    function alterarCampo(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    }

    function cadastrarScooter(event) {
        event.preventDefault();

        setErro("");
        setMensagem("");

        api.post("/api/scooters/", {
            nome: form.nome,
            marca: form.marca,
            preco: form.preco,
            bateria: Number(form.bateria),
            velocidade: Number(form.velocidade),
            estoque: Number(form.estoque)
        })
            .then(() => {
                setMensagem("Scooter cadastrada com sucesso!");

                setTimeout(() => {
                    navigate("/");
                }, 1000);
            })
            .catch((error) => {
                console.log(error);

                if (error.response?.status === 403) {
                    setErro("Você não tem permissão para cadastrar scooters.");
                } else {
                    setErro("Erro ao cadastrar scooter.");
                }
            });
    }

    return (
        <div className="container">
            <div className="card form-card">
                <h1 className="page-title">Cadastrar Scooter</h1>

                <p className="info">
                    Área administrativa para cadastro de novas scooters.
                </p>

                {mensagem && <div className="success">{mensagem}</div>}
                {erro && <div className="error">{erro}</div>}

                <form onSubmit={cadastrarScooter}>
                    <div className="form-group">
                        <label>Nome</label>
                        <input
                            name="nome"
                            value={form.nome}
                            onChange={alterarCampo}
                            placeholder="Ex: EcoMove Urban"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Marca</label>
                        <input
                            name="marca"
                            value={form.marca}
                            onChange={alterarCampo}
                            placeholder="Ex: EcoMove"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Preço</label>
                        <input
                            name="preco"
                            value={form.preco}
                            onChange={alterarCampo}
                            placeholder="Ex: 6149.90"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Bateria</label>
                        <input
                            name="bateria"
                            type="number"
                            value={form.bateria}
                            onChange={alterarCampo}
                            placeholder="Ex: 45"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Velocidade</label>
                        <input
                            name="velocidade"
                            type="number"
                            value={form.velocidade}
                            onChange={alterarCampo}
                            placeholder="Ex: 25"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Estoque</label>
                        <input
                            name="estoque"
                            type="number"
                            value={form.estoque}
                            onChange={alterarCampo}
                            placeholder="Ex: 10"
                            required
                        />
                    </div>

                    <button className="btn" type="submit">
                        Cadastrar
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ScooterCreate;