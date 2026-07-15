function Card({ titulo, tipo, productos }) {
  let valor = "";

  if (tipo === "productos") {
    valor = productos.length;
  } else if (tipo === "inventario") {
    const total = productos.reduce((acumulador, producto) => {
      return acumulador + producto.precio;
    }, 0);

    valor = "$" + total.toFixed(2);
  } else if (tipo === "categorias") {
    valor = 6;
  }

  return (
    <div className="card">
      <h3>{titulo}</h3>
      <p>{valor}</p>
    </div>
  );
}

export default Card;