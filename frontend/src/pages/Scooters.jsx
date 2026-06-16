import { useEffect, useState } from "react";
import api from "../services/api";

function Scooters() {
    const [scooters, setScooters] = useState([]);
    const [quantidade, setQuantidade] = useState(1);
    const [tipoFrete, setTipoFrete] = useState("ECONOMICO");
    const [metodoPagamento, setMetodoPagamento] = useState("PIX");
    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState("");

    useEffect(() => {
        carregarScooters();
    }, []);

    function carregarScooters() {
        api.get("/api/scooters/")
            .then((response) => {
                setScooters(response.data);
            })
            .catch((error) => {
                console.log(error);
                setErro("Erro ao carregar scooters.");
            });
    }

    function comprar(id) {
        setMensagem("");
        setErro("");

        api.post("/api/orders/", {
            scooter_id: Number(id),
            quantidade: Number(quantidade),
            tipo_frete: tipoFrete,
            metodo_pagamento: metodoPagamento
        })
            .then((response) => {
                console.log("Pedido criado:", response.data);
                setMensagem("Pedido realizado com sucesso!");
            })
            .catch((error) => {
                console.log("Erro ao criar pedido:", error);
                setErro("Erro ao realizar pedido.");
            });
    }

    return (
        <div className="container">
            <h1 className="page-title">Scooters disponíveis</h1>

            {mensagem && <div className="success">{mensagem}</div>}
            {erro && <div className="error">{erro}</div>}

            <div className="card buy-options">
                <h2>Opções da compra</h2>

                <div className="form-group">
                    <label>Quantidade</label>
                    <input
                        type="number"
                        min="1"
                        value={quantidade}
                        onChange={(e) => setQuantidade(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Tipo de frete</label>
                    <select
                        value={tipoFrete}
                        onChange={(e) => setTipoFrete(e.target.value)}
                    >
                        <option value="ECONOMICO">Econômico</option>
                        <option value="EXPRESSO">Expresso</option>
                        <option value="PREMIUM">Premium</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Pagamento</label>
                    <select
                        value={metodoPagamento}
                        onChange={(e) => setMetodoPagamento(e.target.value)}
                    >
                        <option value="PIX">PIX</option>
                        <option value="CARTAO">Cartão</option>
                        <option value="BOLETO">Boleto</option>
                    </select>
                </div>
            </div>

            {scooters.length === 0 && (
                <div className="card">
                    <p>Nenhuma scooter cadastrada.</p>
                </div>
            )}

            <div className="grid">
                {scooters.map((scooter) => (
                    <div className="card" key={scooter.id}>
                        <h2>{scooter.nome}</h2>

                        <p className="info">Marca: {scooter.marca}</p>
                        <p className="price">R$ {scooter.preco}</p>
                        <p>Bateria: {scooter.bateria} km</p>
                        <p>Velocidade: {scooter.velocidade} km/h</p>
                        <p>Estoque: {scooter.estoque}</p>

                        <button
                            className="btn"
                            onClick={() => comprar(scooter.id)}
                        >
                            Comprar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Scooters;