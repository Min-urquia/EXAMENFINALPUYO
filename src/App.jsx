import { useState } from "react";
import "./App.css";
import { menu } from "./pages/menudatos";
import Inicio from "./pages/Inicio";
import MenuPage from "./pages/Menu";
import Carrito from "./pages/Carrito";
import Pedidos from "./pages/Pedidos";
import Contacto from "./pages/Contacto";

const paginas = ["Inicio", "Menú", "Pedidos", "Contacto"];

function leerPedidosGuardados() {
  try {
    return JSON.parse(localStorage.getItem("pedidosRestaurante")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [categoria, setCategoria] = useState("Todos");
  const [carrito, setCarrito] = useState([]);
  const [vista, setVista] = useState("Inicio");
  const [pedidos, setPedidos] = useState(leerPedidosGuardados);
  const [mensaje, setMensaje] = useState("");

  const cantidadProductos = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  function agregar(producto) {
    setCarrito((actual) => {
      const existe = actual.find((item) => item.id === producto.id);

      if (existe) {
        return actual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...actual, { ...producto, cantidad: 1 }];
    });
    setMensaje("");
  }

  function cambiarCantidad(id, cambio) {
    setCarrito((actual) =>
      actual
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad + cambio }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  function guardarPedidos(pedidosActualizados) {
    setPedidos(pedidosActualizados);
    localStorage.setItem(
      "pedidosRestaurante",
      JSON.stringify(pedidosActualizados)
    );
  }

  function confirmarPedido(datosCliente) {
    if (carrito.length === 0) {
      setMensaje("Agrega productos antes de confirmar.");
      return;
    }

    const total = carrito.reduce(
      (suma, item) => suma + item.precio * item.cantidad,
      0
    );
    const nuevoPedido = {
      numero: Date.now(),
      ...datosCliente,
      productos: carrito,
      total,
      fecha: new Date().toLocaleString("es-PE"),
      estado: "Pendiente",
    };

    guardarPedidos([nuevoPedido, ...pedidos]);
    setCarrito([]);
    setMensaje(
      `¡Pedido #${String(nuevoPedido.numero).slice(-6)} registrado correctamente!`
    );
    setVista("Pedidos");
  }

  function cambiarEstado(numero, estado) {
    const pedidosActualizados = pedidos.map((pedido) =>
      pedido.numero === numero ? { ...pedido, estado } : pedido
    );
    guardarPedidos(pedidosActualizados);
  }

  function cambiarVista(pagina) {
    setVista(pagina);
    setMensaje("");
  }

  const paginaActual = {
    Inicio: (
      <Inicio
        menu={menu}
        agregar={agregar}
        irAlMenu={() => cambiarVista("Menú")}
      />
    ),
    Menú: (
      <MenuPage
        menu={menu}
        categoria={categoria}
        setCategoria={setCategoria}
        agregar={agregar}
      />
    ),
    Carrito: (
      <Carrito
        carrito={carrito}
        cambiarCantidad={cambiarCantidad}
        confirmarPedido={confirmarPedido}
        irAlMenu={() => cambiarVista("Menú")}
      />
    ),
    Pedidos: <Pedidos pedidos={pedidos} cambiarEstado={cambiarEstado} />,
    Contacto: <Contacto />,
  }[vista];

  return (
    <div className="app">
      <header className="navbar">
        <button className="logo" onClick={() => cambiarVista("Inicio")}>
          <span aria-hidden="true">🍽️</span> Sabor Express
        </button>

        <nav aria-label="Navegación principal">
          {paginas.map((pagina) => (
            <button
              key={pagina}
              className={vista === pagina ? "nav-link activo" : "nav-link"}
              onClick={() => cambiarVista(pagina)}
            >
              {pagina}
              {pagina === "Pedidos" && pedidos.length > 0
                ? ` (${pedidos.length})`
                : ""}
            </button>
          ))}
        </nav>

        <button
          className="cart-button"
          onClick={() => cambiarVista("Carrito")}
        >
          🛒 Carrito ({cantidadProductos})
        </button>
      </header>

      <main>
        {mensaje && (
          <div className="mensaje" role="status">
            {mensaje}
            <button
              aria-label="Cerrar mensaje"
              onClick={() => setMensaje("")}
            >
              ×
            </button>
          </div>
        )}
        {paginaActual}
      </main>

      <footer>
        <strong>🍽️ Sabor Express</strong>
        <p>Buenos sabores, buenos momentos.</p>
        <small>© 2026 Sabor Express. Todos los derechos reservados.</small>
      </footer>
    </div>
  );
}
