import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import FormularioProducto from "./components/FormularioProducto";
import FiltroCategoria from "./components/FiltroCategoria";
import TablaProductos from "./components/TablaProductos";
import TotalInventario from "./components/TotalInventario";
import Footer from "./components/Footer";

function App() {

  const [productos, setProductos] = useState([]);
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");

  return (
    <>

      <Navbar />


      <div id="inicio">
        <Hero />
      </div>


      <div className="cards">

        <Card
          titulo="Productos Registrados"
          tipo="productos"
          productos={productos}
        />

        <Card
          titulo="Valor del Inventario"
          tipo="inventario"
          productos={productos}
        />

        <Card
          titulo="Categorías Disponibles"
          tipo="categorias"
          productos={productos}
        />

      </div>


      <div id="registrar">
        <FormularioProducto
          productos={productos}
          setProductos={setProductos}
        />
      </div>


      <FiltroCategoria
        categoriaFiltro={categoriaFiltro}
        setCategoriaFiltro={setCategoriaFiltro}
      />


      <div id="inventario">
        <TablaProductos
          productos={productos}
          setProductos={setProductos}
          categoriaFiltro={categoriaFiltro}
        />
      </div>


      <TotalInventario
        productos={productos}
      />


      <Footer />

    </>
  );
}

export default App;