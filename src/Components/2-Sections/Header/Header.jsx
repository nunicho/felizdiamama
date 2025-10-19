import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faInstagram,
  faLinkedin,
  faFacebook,
  faYoutube,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

const socialLinks = [
  { icon: faFacebook, url: "https://www.facebook.com/cintia.nagy.10" },
];

const Header = () => {
  const typingRef = useRef(null);

  useEffect(() => {
    const text = "¡Feliz día Mamá!";
    const delay = 100;
    const element = typingRef.current;
    let index = 0;

    // limpiamos texto antes de iniciar
    element.textContent = "";

    const interval = setInterval(() => {
      element.textContent += text.charAt(index);
      index++;

      if (index === text.length) clearInterval(interval);
    }, delay);

    return () => clearInterval(interval); // cleanup al desmontar
  }, []);

  return (
    <header className="header vh-100 text-center position-relative">
      <div className="text-container position-relative d-flex flex-column justify-content-center align-items-center h-100">
        <h5 className="text-primary fs-3 fw-bold text-uppercase">
          Cintia Nagy
        </h5>

        <h1 ref={typingRef} className="display-1 fw-bold text-white"></h1>

        <p className="roles text-white text-uppercase fs-4">
          La mejor mamá del mundo
        </p>

        <a
          href="#about"
          className="btn btn-outline-light btn-lg mt-3 d-flex align-items-center justify-content-center gap-3"
        >
          <FontAwesomeIcon icon={faChevronDown} />
          <span>Más sobre mí mamá</span>
        </a>

        <div className="social d-flex gap-3 position-absolute">
          {socialLinks.map(({ icon, url }, index) => (
            <a key={index} href={url} aria-label="Social Link">
              <FontAwesomeIcon icon={icon} className="fa-3x text-white" />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
