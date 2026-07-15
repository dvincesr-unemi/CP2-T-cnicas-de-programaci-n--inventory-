function TotalInventario({ productos }) {

  const total = productos.reduce((acumulador, producto) => {
    return acumulador + producto.precio;
  }, 0);

  return (
    <section className="total-inventario">
      <h2>Total del Inventario</h2>

      <p>${total.toFixed(2)}</p>
    </section>
  );
}

export default TotalInventario;