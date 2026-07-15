function FiltroCategoria({ categoriaFiltro, setCategoriaFiltro }) {
  return (
    <section className="filtro">
      <h2>Filtrar Productos</h2>

      <select
        value={categoriaFiltro}
        onChange={(e) => setCategoriaFiltro(e.target.value)}
      >
        <option value="Todas">Todas las categorías</option>
        <option value="Computadoras">Computadoras</option>
        <option value="Componentes">Componentes</option>
        <option value="Periféricos">Periféricos</option>
        <option value="Accesorios">Accesorios</option>
        <option value="Mobiliario">Mobiliario</option>
        <option value="Otros">Otros</option>
      </select>
    </section>
  );
}

export default FiltroCategoria;