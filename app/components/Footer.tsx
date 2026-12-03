import Link from "next/link";

const instagram = "https://www.instagram.com/sudestadapinamar/";
const whatsapp = "https://wa.me/5492254587288";
const maps = "https://maps.app.goo.gl/C6p6ncHirta16EpG8";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-wordmark" prefetch={false}>SUDESTADA</Link>
          <p>Escuela de surf · Pinamar</p>
          <p>El mar, las olas y buenos momentos desde 2013.</p>
        </div>

        <nav aria-label="Enlaces del pie de página" className="footer-links">
          <h2>Explorá</h2>
          <Link href="/quienes-somos/" prefetch={false}>La escuela</Link>
          <Link href="/#propuestas" prefetch={false}>Actividades</Link>
          <Link href="/los-profes/" prefetch={false}>El equipo</Link>
          <Link href="/contacto/" prefetch={false}>Contacto</Link>
        </nav>

        <div className="footer-contact">
          <h2>Encontranos</h2>
          <a href={maps} target="_blank" rel="noopener noreferrer">Pinamar, Buenos Aires</a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp · +54 9 2254 587288</a>
          <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram · @sudestadapinamar</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Sudestada Escuela de Surf</span>
        <span>Pinamar, Argentina</span>
      </div>
    </footer>
  );
}
