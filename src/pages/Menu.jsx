import Producto from "../components/Producto";

// Opciones disponibles para filtrar los productos del menú.
const categorias = ["Todos", "Hamburguesas", "Pizzas", "Platos", "Bebidas"];

// Página que permite filtrar el menú y agregar productos al carrito.
export default function MenuPage({
  menu,
  categoria,
  setCategoria,
  agregar,
}) {
  // Si se elige "Todos", conserva el menú completo; de lo contrario filtra por categoría.
  const productosFiltrados =
    categoria === "Todos"
      ? menu
      : menu.filter((producto) => producto.categoria === categoria);

  return (
    <section className="seccion">
      <h1>Nuestro menú</h1>
      <p className="subtitulo">Elige tus platos favoritos.</p>

      {/* Cada botón actualiza la categoría seleccionada. */}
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

      {/* Renderiza una tarjeta por cada producto que coincide con el filtro. */}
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
