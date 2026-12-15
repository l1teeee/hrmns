import Image from "next/image";
import wordmark from "@/assets/footer/footer-wordmark.webp";
import { Reveal } from "@/components/motion/reveal";
import "./footer.css";

export function Footer() {
  return (
    <footer className="site-footer" aria-label="Hermanos de Leche">
      <Reveal className="footer-artwork-wrap" rootMargin="320px 0px" once={false}>
        <div className="footer-artwork" aria-hidden="true" />
        <div className="footer-illustration footer-illustration-left" aria-hidden="true">
          <div className="footer-hand" />
        </div>
        <div className="footer-illustration footer-illustration-right" aria-hidden="true">
          <div className="footer-palm" />
        </div>
      </Reveal>
      <div className="footer-content">
        <a href="#inicio" className="footer-brand" aria-label="Hermanos de Leche, volver al inicio">
          <Image src={wordmark} alt="" sizes="(max-width: 700px) 72vw, (max-width: 1712px) 25vw, 428px" className="footer-wordmark" />
        </a>
        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          <a href="#menu">Menú</a>
          <a href="#local">El local</a>
          <a href="#eventos">Eventos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div className="footer-details" id="contacto">
          <a
            className="footer-social"
            href="https://www.instagram.com/hnosdeleche/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Hermanos de Leche"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1.15" />
            </svg>
          </a>
          <address className="footer-contact">
            <a href="https://maps.app.goo.gl/TyAPREfukLCgGsds9" target="_blank" rel="noopener noreferrer">85 Av. Nte. #116 · San Salvador</a>
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Hermanos de Leche. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
