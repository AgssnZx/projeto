import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Espacos from "./pages/Espacos";
import CadastrarEspaco from "./pages/CadastrarEspaco";
import Usuarios from "./pages/Usuarios";
import CadastrarUsuario from "./pages/CadastrarUsuario";
import Reservas from "./pages/Reservas";
import CadastrarReserva from "./pages/CadastrarReserva";
import Agenda from "./pages/Agenda";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/espacos" element={<Espacos />} />
      <Route path="/espacos/cadastrar" element={<CadastrarEspaco />} />
      <Route path="/usuarios" element={<Usuarios />} />
      <Route path="/usuarios/cadastrar" element={<CadastrarUsuario />} />
      <Route path="/reservas" element={<Reservas />} />
      <Route path="/reservas/cadastrar" element={<CadastrarReserva />} />
      <Route path="/agenda" element={<Agenda />} />
    </Routes>
  );
}
