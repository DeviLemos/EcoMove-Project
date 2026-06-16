import { useEffect, useState } from "react";
import api from "../services/api";

function Payments() {
    const [payments, setPayments] = useState([]);
    const [erro, setErro] = useState("");

    useEffect(() => {
        carregarPagamentos();
    }, []);

    function carregarPagamentos() {
        api.get("/api/payments/")
            .then((response) => {
                setPayments(response.data);
            })
            .catch((error) => {
                console.log(error);
                setErro("Erro ao carregar pagamentos.");
            });
    }

    return (
        <div className="container">
            <h1 className="page-title">Pagamentos</h1>

            <button className="btn" onClick={carregarPagamentos}>
                Atualizar pagamentos
            </button>

            <br />
            <br />

            {erro && <div className="error">{erro}</div>}

            {payments.length === 0 && !erro && (
                <div className="card">
                    <p>Nenhum pagamento encontrado.</p>
                </div>
            )}

            <div className="grid">
                {payments.map((payment) => (
                    <div className="card" key={payment.id}>
                        <h2>Pagamento #{payment.id}</h2>

                        <p className="info">Pedido ID: {payment.pedido_id}</p>
                        <p>Método: {payment.metodo}</p>

                        <p className="price">
                            R$ {payment.valor}
                        </p>

                        <p>Status: {payment.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Payments;