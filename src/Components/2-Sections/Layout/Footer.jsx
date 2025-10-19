import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white py-4">
      <Container>
        <div className="d-flex flex-column align-items-center justify-content-center text-center">
          <p className="mb-0">
            Copyright &copy; 2025 | Bautista Tomás Alonso Nagy. Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
