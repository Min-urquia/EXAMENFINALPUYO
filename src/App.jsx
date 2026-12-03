import { useState } from "react";
import "./App.css";
import { menu } from "./pages/menudatos";
import Inicio from "./pages/Inicio";
import MenuPage from "./pages/Menu";
import Carrito from "./pages/Carrito";
import Pedidos from "./pages/Pedidos";
import Contacto from "./pages/Contacto";

// Lista las páginas que aparecen como enlaces en la barra de navegación.
const paginas = ["Inicio", "Menú", "Pedidos", "Contacto"];

// Lee los pedidos guardados en el navegador.
// Si no existe el dato o está dañado, comienza con una lista vacía.
function leerPedidosGuardados() {
  try {
    return JSON.parse(localStorage.getItem("pedidosRestaurante")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  // Estado de categoría seleccionada en la página del menú.
  const [categoria, setCategoria] = useState("Todos");
  // Productos agregados al carrito y la cantidad de unidades de cada uno.
  const [carrito, setCarrito] = useState([]);
  // Nombre de la página que debe mostrarse actualmente.
  const [vista, setVista] = useState("Inicio");
  // Historial de pedidos recuperado desde el almacenamiento local.
  const [pedidos, setPedidos] = useState(leerPedidosGuardados);
  // Mensaje temporal que se muestra al usuario en la interfaz.
  const [mensaje, setMensaje] = useState("");

  // Suma todas las unidades del carrito para mostrar el contador superior.
  const cantidadProductos = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  // Agrega un producto nuevo o incrementa su cantidad si ya está en el carrito.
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

  // Modifica la cantidad de un producto y elimina los elementos que llegan a cero.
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

  // Actualiza el estado de pedidos y los conserva en localStorage.
  function guardarPedidos(pedidosActualizados) {
    setPedidos(pedidosActualizados);
    localStorage.setItem(
      "pedidosRestaurante",
      JSON.stringify(pedidosActualizados)
    );
  }

  // Valida el carrito, calcula el total y registra un nuevo pedido.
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

  // Busca un pedido por su número y reemplaza únicamente su estado.
  function cambiarEstado(numero, estado) {
    const pedidosActualizados = pedidos.map((pedido) =>
      pedido.numero === numero ? { ...pedido, estado } : pedido
    );
    guardarPedidos(pedidosActualizados);
  }

  // Cambia la página visible y limpia los mensajes anteriores.
  function cambiarVista(pagina) {
    setVista(pagina);
    setMensaje("");
  }

  // Asocia cada nombre de página con el componente que debe renderizarse.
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
