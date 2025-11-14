import { Routes, Route, Link } from "react-router-dom";
import Inicio from "./components/Inicio.jsx"
import Empresas from "./components/Empresas.jsx";
import Mapas from "./components/Mapa.jsx";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Inicio</Link> | <Link to="/Empresas">Las Empresas</Link> | <Link to="/Mapas">Mapas</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Empresas" element={<Empresas />} />
        <Route path="/Mapas" element={<Mapas />} />
      </Routes>
    </div>
  );
}

export default App;