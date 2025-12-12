import React, { useEffect, useState } from "react";
import { getEspacos, deleteEspaco } from "../services/firestore";
import { Link } from "react-router-dom";

export default function Espacos() {
  const [espacos, setEspacos] = useState([]);

  useEffect(() => {
    getEspacos().then(setEspacos);
  }, []);

  async function remover(id) {
    await deleteEspaco(id);
    alert("Espaço removido!");
    getEspacos().then(setEspacos);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Gestão de Espaços</h1>

      <Link to="/espacos/cadastrar">
        <button>Novo Espaço</button>
      </Link>

      {espacos.map((e) => (
        <div className="card" key={e.id}>
          <h3>{e.nome}</h3>
          <p>Tipo: {e.tipo}</p>
          <p>Capacidade: {e.capacidade}</p>
          <button onClick={() => remover(e.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}
