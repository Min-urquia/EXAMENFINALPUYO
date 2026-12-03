export default function Producto({ producto, agregar }) {
  return (
    <article className="producto-card">
      <img
        className="producto-imagen"
        src={producto.imagen}
        alt={producto.nombre}
        loading="lazy"
      />
      <div className="producto-contenido">
        <span className="producto-categoria">{producto.categoria}</span>
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>
        <div className="producto-pie">
          <strong>S/ {producto.precio.toFixed(2)}</strong>
          <button type="button" onClick={() => agregar(producto)}>
            + Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
