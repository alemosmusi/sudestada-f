import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos/", label: "La escuela" },
  { href: "/#propuestas", label: "Actividades" },
  { href: "/los-profes/", label: "El equipo" },
  { href: "/contacto/", label: "Contacto" },
];

export default function Navbar() {
  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Sudestada, inicio" prefetch={false}>
            <Image src="/logofondotransp320.png" alt="Sudestada Escuela de Surf" width={80} height={80} priority />
          </Link>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {navLinks.map((link) => <Link key={link.href} href={link.href} prefetch={false}>{link.label}</Link>)}
          </nav>

          <details className="mobile-menu">
            <summary aria-label="Abrir menú de navegación">
              <span>Menú</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </summary>
            <nav aria-label="Navegación móvil">
              {navLinks.map((link) => <Link key={link.href} href={link.href} prefetch={false}>{link.label}</Link>)}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
