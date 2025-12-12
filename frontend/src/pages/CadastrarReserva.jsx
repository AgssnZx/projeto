import React, { useEffect, useState } from "react";
import { addReserva, getUsuarios, getEspacos } from "../services/firestore";
import { useNavigate } from "react-router-dom";

export default function CadastrarReserva() {
  const [usuarios, setUsuarios] = useState([]);
  const [espacos, setEspacos] = useState([]);

  const [form, setForm] = useState({
    usuarioId: "",
    usuarioNome: "",
    espacoId: "",
    inicio: "",
    fim: ""
  });

  const nav = useNavigate();

  useEffect(() => {
    getUsuarios().then(setUsuarios);
    getEspacos().then(setEspacos);
  }, []);

  async function salvar() {
    await addReserva(form);
    alert("Reserva criada!");
    nav("/reservas");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Cadastrar Reserva</h1>

      <select
        onChange={(e) => {
          const u = usuarios.find((x) => x.id === e.target.value);
          setForm({
            ...form,
            usuarioId: u.id,
            usuarioNome: u.nome
          });
        }}
      >
        <option>Selecione um usuário</option>
        {usuarios.map((u) => (
          <option value={u.id} key={u.id}>
            {u.nome}
          </option>
        ))}
      </select>

      <select
        name="espacoId"
        onChange={(e) => setForm({ ...form, espacoId: e.target.value })}
      >
        <option>Selecione um espaço</option>
        {espacos.map((e) => (
          <option value={e.id} key={e.id}>
            {e.nome}
          </option>
        ))}
      </select>

      <input type="datetime-local" name="inicio" onChange={(e) => setForm({ ...form, inicio: e.target.value })} />
      <input type="datetime-local" name="fim" onChange={(e) => setForm({ ...form, fim: e.target.value })} />

      <button onClick={salvar}>Salvar</button>
    </div>
  );
}
