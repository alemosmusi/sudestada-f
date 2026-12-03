import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sudestadapinamar.com.ar"),
  title: {
    default: "Sudestada | Escuela de Surf en Pinamar",
    template: "%s | Sudestada Pinamar",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logofondotransp320.png",
  },
  description: "Surf, paddle surf, aguas abiertas y peque surf en Pinamar. Aprendé y disfrutá del mar con Sudestada Escuela de Surf.",
  openGraph: {
    title: "Sudestada | Escuela de Surf en Pinamar",
    description: "Surf, agua y buenos momentos en nuestra casita de playa.",
    url: "https://www.sudestadapinamar.com.ar",
    siteName: "Sudestada Escuela de Surf",
    locale: "es_AR",
    type: "website",
    images: ["/fotohome.avif"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>
        <Navbar />
        <div id="contenido" className="site-content">{children}</div>
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
