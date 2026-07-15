import { useState } from "react";

function FormularioProducto({ productos, setProductos }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");

  const limpiarFormulario = () => {
    setNombre("");
    setDescripcion("");
    setPrecio("");
    setCategoria("");
  };

  const registrarProducto = () => {
    if (nombre.trim() === "") {
      alert("Ingrese el nombre del producto.");
      return;
    }

    if (descripcion.trim() === "") {
      alert("Ingrese la descripción del producto.");
      return;
    }

    if (precio === "" || Number(precio) <= 0) {
      alert("Ingrese un precio válido.");
      return;
    }

    if (categoria === "") {
      alert("Seleccione una categoría.");
      return;
    }

    const producto = {
      id: Date.now(),
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio: Number(precio),
      categoria: categoria
    };

    const nuevosProductos = [...productos, producto];

    setProductos(nuevosProductos);

    alert("Producto registrado correctamente.");

    limpiarFormulario();
  };

  return (
    <section className="formulario">
      <h2>Registrar Producto</h2>

      <input
        type="text"
        placeholder="Nombre del producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      ></textarea>

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="">Seleccione una categoría</option>
        <option value="Computadoras">Computadoras</option>
        <option value="Componentes">Componentes</option>
        <option value="Periféricos">Periféricos</option>
        <option value="Accesorios">Accesorios</option>
        <option value="Mobiliario">Mobiliario</option>
        <option value="Otros">Otros</option>
      </select>

      <button type="button" onClick={registrarProducto}>
        Registrar Producto
      </button>
    </section>
  );
}

export default FormularioProducto;