function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>ByteZone</h2>
      </div>

      <ul className="menu">

        <li>
          <a href="#inicio">
            Inicio
          </a>
        </li>

        <li>
          <a href="#inventario">
            Inventario
          </a>
        </li>

        <li>
          <a href="#registrar">
            Registrar Producto
          </a>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;