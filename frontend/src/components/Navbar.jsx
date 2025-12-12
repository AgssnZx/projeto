import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <img className="logo" src="/assets/jovemtech.png" alt="Logo" />

      <div>
        <Link to="/">Inicio</Link>
        <Link to="/espacos">Espaços</Link>
        <Link to="/usuarios">Usuários</Link>
        <Link to="/reservas">Reservas</Link>
        <Link to="/agenda">Agenda</Link>
      </div>
    </nav>
  );
}
