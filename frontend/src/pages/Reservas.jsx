import React, { useEffect, useState } from "react";
import { getReservas, deleteReserva } from "../services/firestore";
import { Link } from "react-router-dom";

export default function Reservas() {
  const [reservas, setReservas] = useState([]);

  useEffect(() => {
    getReservas().then(setReservas);
  }, []);

  async function remover(id) {
    await deleteReserva(id);
    alert("Reserva excluída!");
    getReservas().then(setReservas);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Reservas</h1>

      <Link to="/reservas/cadastrar">
        <button>Nova Reserva</button>
      </Link>

      {reservas.map((r) => (
        <div className="card" key={r.id}>
          <h3>{r.usuarioNome}</h3>
          <p>Espaço: {r.espacoId}</p>
          <p>
            {new Date(r.inicio).toLocaleString()} —{" "}
            {new Date(r.fim).toLocaleString()}
          </p>
          <button onClick={() => remover(r.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}
