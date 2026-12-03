// Presenta el historial de pedidos y permite actualizar el estado de cada uno.
export default function Pedidos({ pedidos, cambiarEstado }) {
  return (
    <section className="seccion">
      <h1>Administración de pedidos</h1>
      <p className="subtitulo">
        Consulta y actualiza el estado de cada pedido.
      </p>

      {/* Indica que todavía no hay pedidos o muestra una tarjeta por cada pedido. */}
      {pedidos.length === 0 ? (
        <div className="vacio">
          <span aria-hidden="true">📋</span>
          <h2>Aún no hay pedidos registrados</h2>
        </div>
      ) : (
        <div className="lista-pedidos">
          {pedidos.map((pedido) => (
            <article className="pedido-card" key={pedido.numero}>
              <div className="pedido-cabecera">
                <strong>Pedido #{String(pedido.numero).slice(-6)}</strong>
                <span
                  className={`estado ${pedido.estado
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {pedido.estado}
                </span>
              </div>
              <p>
                <strong>Cliente:</strong> {pedido.cliente}
              </p>
              <p>
                <strong>Dirección:</strong> {pedido.direccion}
              </p>
              <p>
                <strong>Fecha:</strong> {pedido.fecha}
              </p>
              <p>
                <strong>Pago:</strong> {pedido.pago}
              </p>
              <ul>
                {/* Detalla los productos y cantidades incluidos en este pedido. */}
                {pedido.productos.map((producto) => (
                  <li key={producto.id}>
                    {producto.nombre} × {producto.cantidad}
                  </li>
                ))}
              </ul>
              <div className="pedido-pie">
                <strong>Total: S/ {pedido.total.toFixed(2)}</strong>
                <label className="sr-only" htmlFor={`estado-${pedido.numero}`}>
                  Estado del pedido {String(pedido.numero).slice(-6)}
                </label>
                {/* Comunica al componente principal el nuevo estado seleccionado. */}
                <select
                  id={`estado-${pedido.numero}`}
                  value={pedido.estado}
                  onChange={(evento) =>
                    cambiarEstado(pedido.numero, evento.target.value)
                  }
                >
                  <option>Pendiente</option>
                  <option>En preparación</option>
                  <option>En camino</option>
                  <option>Entregado</option>
                  <option>Cancelado</option>
                </select>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
