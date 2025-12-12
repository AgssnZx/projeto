import React, { useEffect, useState } from "react";
import { getReservas, getEspacos } from "../services/firestore";

export default function Agenda() {
  const [reservas, setReservas] = useState([]);
  const [espacos, setEspacos] = useState([]);

  useEffect(() => {
    getEspacos().then(setEspacos);
    getReservas().then(setReservas);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Agenda de Ocupação</h1>

      {espacos.map((e) => (
        <div className="card" key={e.id}>
          <h3>{e.nome}</h3>

          {reservas
            .filter((r) => r.espacoId === e.id)
            .map((r) => (
              <p key={r.id}>
                {new Date(r.inicio).toLocaleString()} →{" "}
                {new Date(r.fim).toLocaleString()} <br />
                Usuário: {r.usuarioNome}
              </p>
            ))}

          {reservas.filter((r) => r.espacoId === e.id).length === 0 && (
            <p>Sem reservas</p>
          )}
        </div>
      ))}
    </div>
  );
}
