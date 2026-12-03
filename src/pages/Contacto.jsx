// Página informativa con los canales de atención y el horario del restaurante.
export default function Contacto() {
  return (
    <section className="seccion contacto">
      <span className="contacto-icono" aria-hidden="true">
        📍
      </span>
      <h1>Estamos para atenderte</h1>
      <p>Preparamos tus platos favoritos con ingredientes frescos.</p>
      <div className="panel">
        <p>📞 Teléfono: agrega aquí tu número</p>
        <p>🕒 Horario: lunes a domingo, 12:00 p. m. – 10:00 p. m.</p>
        <p>📍 Dirección: agrega aquí la dirección de tu restaurante</p>
      </div>
    </section>
  );
}
