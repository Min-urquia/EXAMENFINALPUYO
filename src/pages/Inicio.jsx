import Producto from "../components/Producto";

// Página de bienvenida: presenta el restaurante y algunos productos destacados.
export default function Inicio({ menu, agregar, irAlMenu }) {
  return (
    <>
      {/* Sección principal con acceso directo al menú y una imagen destacada. */}
      <section className="hero">
        <div className="hero-text">
          <span className="etiqueta">SABOR QUE ENAMORA</span>
          <h1>
            Tu comida favorita,
            <br />a un clic de distancia.
          </h1>
          <p>
            Descubre nuestros platos, arma tu pedido y disfruta de algo
            delicioso.
          </p>
          <button className="btn-principal" onClick={irAlMenu}>
            Ver nuestro menú →
          </button>
        </div>
        <img
          className="hero-imagen"
          src={menu[0].imagen}
          alt="Hamburguesa recién preparada"
        />
      </section>

      {/* Muestra los tres primeros productos del menú como favoritos. */}
      <section className="seccion">
        <h2>Los favoritos de la casa</h2>
        <p className="subtitulo">Los sabores que nuestros clientes aman.</p>
        <div className="productos-grid">
          {menu.slice(0, 3).map((producto) => (
            <Producto
              key={producto.id}
              producto={producto}
              agregar={agregar}
            />
          ))}
        </div>
      </section>
    </>
  );
}
