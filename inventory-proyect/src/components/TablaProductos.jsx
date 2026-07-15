function TablaProductos({
  productos,
  setProductos,
  categoriaFiltro
}) {

  const eliminarProducto = (id) => {
    const confirmar = confirm("¿Desea eliminar este producto?");

    if (confirmar) {
      const nuevosProductos = productos.filter(
        (producto) => producto.id !== id
      );

      setProductos(nuevosProductos);

      alert("Producto eliminado correctamente.");
    }
  };

  const productosFiltrados =
    categoriaFiltro === "Todas"
      ? productos
      : productos.filter(
          (producto) => producto.categoria === categoriaFiltro
        );

  return (
    <section className="tabla-productos">

      <h2>Lista de Productos</h2>

      <table>

        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {productosFiltrados.length === 0 ? (
            <tr>
              <td colSpan="5">
                No hay productos registrados.
              </td>
            </tr>
          ) : (

            productosFiltrados.map((producto) => (
              <tr key={producto.id}>

                <td>{producto.nombre}</td>

                <td>{producto.descripcion}</td>

                <td>${producto.precio}</td>

                <td>{producto.categoria}</td>

                <td>
                  <button
                    onClick={() => eliminarProducto(producto.id)}
                  >
                    Eliminar
                  </button>
                </td>

              </tr>
            ))

          )}

        </tbody>

      </table>

    </section>
  );
}

export default TablaProductos;