import Producto from "../components/Producto";

const categorias = ["Todos", "Hamburguesas", "Pizzas", "Platos", "Bebidas"];

export default function MenuPage({
  menu,
  categoria,
  setCategoria,
  agregar,
}) {
  const productosFiltrados =
    categoria === "Todos"
      ? menu
      : menu.filter((producto) => producto.categoria === categoria);

  return (
    <section className="seccion">
      <h1>Nuestro menú</h1>
      <p className="subtitulo">Elige tus platos favoritos.</p>

      <div className="categorias" aria-label="Filtrar por categoría">
        {categorias.map((nombreCategoria) => (
          <button
            key={nombreCategoria}
            className={
              categoria === nombreCategoria
                ? "categoria seleccionada"
                : "categoria"
            }
            onClick={() => setCategoria(nombreCategoria)}
          >
            {nombreCategoria}
          </button>
        ))}
      </div>

      <div className="productos-grid">
        {productosFiltrados.map((producto) => (
          <Producto
            key={producto.id}
            producto={producto}
            agregar={agregar}
          />
        ))}
      </div>
    </section>
  );
}
