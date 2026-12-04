const whatsapp = "https://wa.me/5492254587288?text=Hola%20Sudestada%2C%20quiero%20consultar%20por%20las%20clases";
const instagram = "https://www.instagram.com/sudestadapinamar/";

export default function ReviewsSection() {
  return (
    <section className="booking-callout" aria-labelledby="booking-title">
      <div>
        <p className="eyebrow">Tu próximo día de mar</p>
        <h2 id="booking-title">¿Nos encontramos en la playa?</h2>
        <p>Escribinos y te ayudamos a elegir la propuesta para vos.</p>
      </div>
      <div className="button-row">
        <a className="button button-light" href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>
        <a className="button button-outline-light" href={instagram} target="_blank" rel="noopener noreferrer">Ver Instagram</a>
      </div>
    </section>
  );
}
