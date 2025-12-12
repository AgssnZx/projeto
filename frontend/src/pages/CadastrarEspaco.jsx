import React, { useState } from "react";
import { addEspaco } from "../services/firestore";
import { useNavigate } from "react-router-dom";

export default function CadastrarEspaco() {
  const [form, setForm] = useState({
    nome: "",
    tipo: "",
    capacidade: ""
  });

  const nav = useNavigate();

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function salvar() {
    await addEspaco(form);
    alert("Espaço cadastrado!");
    nav("/espacos");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Cadastrar Espaço</h1>

      <input name="nome" placeholder="Nome" onChange={change} />
      <input name="tipo" placeholder="Tipo" onChange={change} />
      <input name="capacidade" placeholder="Capacidade" onChange={change} />

      <button onClick={salvar} style={{ marginTop: "20px" }}>
        Salvar
      </button>
    </div>
  );
}
