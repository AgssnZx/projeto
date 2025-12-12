import React, { useEffect, useState } from "react";
import { getUsuarios, getEspacos, getReservas } from "../services/firestore";

export default function Home() {
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [totalEspacos, setTotalEspacos] = useState(0);
  const [totalReservas, setTotalReservas] = useState(0);

  useEffect(() => {
    getUsuarios().then((u) => setTotalUsuarios(u.length));
    getEspacos().then((e) => setTotalEspacos(e.length));
    getReservas().then((r) => setTotalReservas(r.length));
  }, []);

  return (
    <div style={{ paddingBottom: "60px" }}>
      <h1 className="page-title" style={{textAlign: "center"}}>Sistema de Reservas – Jovem Tech</h1>

      <div className="container">
        <p className="home-text">
          Bem-vindo ao sistema de gerenciamento de espaços do <strong>Programa Jovem Tech</strong>.  
          Aqui você administra usuários, espaços, reservas e acompanha a agenda completa do ambiente.
        </p>

        <p className="home-text">
          Este sistema foi desenvolvido para que você treine conceitos reais de programação, integração de banco de dados,
          organização de telas e boas práticas de desenvolvimento moderno.
        </p>

        {/* DASHBOARD */}
        <div style={{ marginTop: "40px" }}>
          <div className="card">
            <h2>Total de Usuários</h2>
            <p style={{ fontSize: "32px", fontWeight: "700" }}>{totalUsuarios}</p>
          </div>

          <div className="card">
            <h2>Total de Espaços</h2>
            <p style={{ fontSize: "32px", fontWeight: "700" }}>{totalEspacos}</p>
          </div>

          <div className="card">
            <h2>Total de Reservas</h2>
            <p style={{ fontSize: "32px", fontWeight: "700" }}>{totalReservas}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
