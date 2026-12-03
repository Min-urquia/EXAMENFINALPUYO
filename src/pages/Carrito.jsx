import { useState } from "react";

// Muestra los productos del carrito y recoge los datos para confirmar un pedido.
export default function Carrito({
  carrito,
  cambiarCantidad,
  confirmarPedido,
  irAlMenu,
}) {
  const [cliente, setCliente] = useState("");
  const [direccion, setDireccion] = useState("");
  const [pago, setPago] = useState("Efectivo");
  // Calcula el importe total usando el precio y la cantidad de cada producto.
  const total = carrito.reduce(
    (suma, producto) => suma + producto.precio * producto.cantidad,
    0
  );

  function enviarPedido(evento) {
    // Evita que el formulario recargue la página y envía los datos a App.
    evento.preventDefault();
    confirmarPedido({ cliente, direccion, pago });
    // Limpia los campos después de enviar el pedido.
    setCliente("");
    setDireccion("");
    setPago("Efectivo");
  }

  return (
    <section className="seccion">
      <h1>Tu carrito</h1>

      {/* Si no hay productos, ofrece regresar al menú; si hay, muestra el resumen y el formulario. */}
      {carrito.length === 0 ? (
        <div className="vacio">
          <span aria-hidden="true">🛒</span>
          <h2>Tu carrito está vacío</h2>
          <button className="btn-principal" onClick={irAlMenu}>
            Explorar menú
          </button>
        </div>
      ) : (
        <div className="checkout">
          <div className="panel">
            {/* Permite ajustar cantidades; los cambios se gestionan en el componente principal. */}
            {carrito.map((producto) => (
              <div className="carrito-item" key={producto.id}>
                <img
                  className="item-imagen"
                  src={producto.imagen}
                  alt={producto.nombre}
                />
                <div className="item-info">
                  <strong>{producto.nombre}</strong>
                  <span>S/ {producto.precio.toFixed(2)} por unidad</span>
                </div>
                <div className="cantidad">
                  <button
                    aria-label={`Quitar una unidad de ${producto.nombre}`}
                    onClick={() => cambiarCantidad(producto.id, -1)}
                  >
                    −
                  </button>
                  <strong>{producto.cantidad}</strong>
                  <button
                    aria-label={`Agregar una unidad de ${producto.nombre}`}
                    onClick={() => cambiarCantidad(producto.id, 1)}
                  >
                    +
                  </button>
                </div>
                <strong>
                  S/ {(producto.precio * producto.cantidad).toFixed(2)}
                </strong>
              </div>
            ))}
            <div className="total">
              <span>Total del pedido</span>
              <strong>S/ {total.toFixed(2)}</strong>
            </div>
          </div>

          {/* Datos necesarios para registrar y entregar el pedido. */}
          <form className="panel formulario" onSubmit={enviarPedido}>
            <h2>Datos del cliente</h2>

            <label htmlFor="cliente">Nombre completo</label>
            <input
              id="cliente"
              required
              value={cliente}
              onChange={(evento) => setCliente(evento.target.value)}
              placeholder="Escribe tu nombre"
            />

            <label htmlFor="direccion">Dirección de entrega</label>
            <input
              id="direccion"
              required
              value={direccion}
              onChange={(evento) => setDireccion(evento.target.value)}
              placeholder="Dirección y referencia"
            />

            <label htmlFor="pago">Método de pago</label>
            <select
              id="pago"
              value={pago}
              onChange={(evento) => setPago(evento.target.value)}
            >
              <option>Efectivo</option>
              <option>Yape / Plin</option>
              <option>Tarjeta</option>
            </select>

            <button className="btn-principal ancho" type="submit">
              Confirmar pedido · S/ {total.toFixed(2)}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
