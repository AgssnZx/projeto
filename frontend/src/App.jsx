import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Usuarios from "./pages/Usuarios";
import CadastrarUsuario from "./pages/CadastrarUsuario";
import Espacos from "./pages/Espacos";
import CadastrarEspaco from "./pages/CadastrarEspaco";
import Reservas from "./pages/Reservas";
import CadastrarReserva from "./pages/CadastrarReserva";
import Agenda from "./pages/Agenda";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />  {/* Agora usa o Navbar com logo e título */}
      
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/usuarios/cadastrar" element={<CadastrarUsuario />} />

        <Route path="/espacos" element={<Espacos />} />
        <Route path="/espacos/cadastrar" element={<CadastrarEspaco />} />

        <Route path="/reservas" element={<Reservas />} />
        <Route path="/reservas/cadastrar" element={<CadastrarReserva />} />

        <Route path="/agenda" element={<Agenda />} />
      </Routes>
    </BrowserRouter>
  );
}
