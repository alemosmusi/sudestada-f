import Image from "next/image";
import ReviewsSection from "./components/ReviewsSection";

const activities = [
  {
    title: "Surf",
    summary: "Primeras olas, nivel medio y perfeccionamiento.",
    image: "/surffotohome.avif",
    href: "/clases/surf/",
    alt: "Clase de surf en el mar",
  },
  {
    title: "Paddle surf",
    summary: "Una forma distinta de encontrarte con el mar.",
    image: "/supfotohome.avif",
    href: "/clases/sup/",
    alt: "Paddle surf en Pinamar",
  },
  {
    title: "Aguas abiertas",
    summary: "Natación en el mar con acompañamiento profesional.",
    image: "/aguasfotohome.avif",
    href: "/clases/aguas-abiertas/",
    alt: "Nadadores en aguas abiertas",
  },
  {
    title: "Peque surf",
    summary: "Juego, agua y primeras experiencias para chicos.",
    image: "/pequefotohome.avif",
    href: "/clases/peque-surf/",
    alt: "Actividad de surf para chicos",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <Image
          src="/fotohome.avif"
          alt="El mar de Pinamar, hogar de Sudestada"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-location">Pinamar · Buenos Aires</p>
          <h1 id="hero-title">El mar nos encuentra.</h1>
          <p className="hero-subtitle">Surf, agua y buenos momentos en nuestra casita de playa.</p>
          <div className="button-row">
            <a className="button button-primary" href="https://wa.me/5492254587288?text=Hola%20Sudestada%21%20Quiero%20reservar%20una%20clase" target="_blank" rel="noopener noreferrer">Reservar una clase</a>
            <a className="button button-outline-light" href="#propuestas">Conocé las propuestas</a>
          </div>
        </div>
        <a className="scroll-cue" href="#propuestas" aria-label="Bajar a las actividades">↓</a>
      </section>

      <section className="intro-section">
        <p className="eyebrow">Escuela de surf · Pinamar</p>
        <h2>Un lugar para aprender,<br className="desktop-break" /> compartir y disfrutar del mar.</h2>
        <p>Desde 2013 hacemos de la playa un espacio para encontrarnos con las olas, en familia y con amigos.</p>
      </section>

      <section className="activities-section" id="propuestas" aria-labelledby="activities-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Elegí tu manera</p>
            <h2 id="activities-title">Propuestas para todos</h2>
          </div>
          <a href="/contacto/" className="text-link">¿Tenés dudas? Hablemos →</a>
        </div>

        <div className="activity-grid">
          {activities.map((activity, index) => (
            <a href={activity.href} className={`activity-card activity-card-${index + 1}`} key={activity.title}>
              <Image src={activity.image} alt={activity.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 25vw" />
              <span className="card-shade" />
              <span className="activity-copy">
                <span className="activity-title">{activity.title}</span>
                <span className="activity-summary">{activity.summary}</span>
                <span className="activity-arrow" aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="story-image">
          <Image src="/quienes-somos1.avif" alt="La casita de playa de Sudestada" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className="story-copy">
          <p className="eyebrow">Nuestra historia</p>
          <h2>Una casita de playa, muchas historias.</h2>
          <p>Sudestada nació como un proyecto familiar y como una forma de compartir el amor por el surf, el mar y las olas. Con el tiempo se sumó un equipo que vive esa misma pasión.</p>
          <a href="/quienes-somos/" className="text-link">Conocé Sudestada →</a>
        </div>
      </section>

      <ReviewsSection />
    </main>
  );
}
