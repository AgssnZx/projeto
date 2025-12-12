import React, { useState } from "react";
import { addUsuario } from "../services/firestore";
import { useNavigate } from "react-router-dom";

export default function CadastrarUsuario() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: ""
  });

  const nav = useNavigate();

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function salvar() {
    await addUsuario(form);
    alert("Usuário cadastrado!");
    nav("/usuarios");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Cadastrar Usuário</h1>

      <input name="nome" placeholder="Nome" onChange={change} />
      <input name="email" placeholder="Email" onChange={change} />
      <input name="telefone" placeholder="Telefone" onChange={change} />

      <button onClick={salvar} style={{ marginTop: "20px" }}>
        Salvar
      </button>
    </div>
  );
}
