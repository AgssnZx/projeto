import React, { useEffect, useState } from "react";
import { getUsuarios, deleteUsuario } from "../services/firestore";
import { Link } from "react-router-dom";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    getUsuarios().then(setUsuarios);
  }, []);

  async function remover(id) {
    await deleteUsuario(id);
    alert("Usuário excluído!");
    getUsuarios().then(setUsuarios);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Gestão de Usuários</h1>

      <Link to="/usuarios/cadastrar">
        <button>Novo Usuário</button>
      </Link>

      {usuarios.map((u) => (
        <div className="card" key={u.id}>
          <h3>{u.nome}</h3>
          <p>Email: {u.email}</p>
          <p>Telefone: {u.telefone}</p>
          <button onClick={() => remover(u.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}
