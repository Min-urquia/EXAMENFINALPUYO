import Producto from "../components/Producto";

export default function Inicio({ menu, agregar, irAlMenu }) {
  return (
    <>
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
