import { Container, Row, Col } from "react-bootstrap";
import AboutImage from "../../../assets/images/cin.jpeg";
import SectionTitle from "../../1-Common/SectionTitle/SectionTitle";

const About = () => {
  return (
    <section id="about" className="about bg-light py-5">
      <Container>

        {/* Título */}
        <SectionTitle
          primaryTitle="Datos sobre Cintia"
          secondaryTitle="Conozcan a mi mamá"
        />

        {/* Contenido */}
        <Row className="about-content align-items-center g-5">
          <Col xs={12} md={4} className="text-center">
            <img
              src={AboutImage}
              alt="Cintia Nagy"
              className="about-img img-fluid rounded-circle"
            />
          </Col>
          <Col xs={12} md={8}>
            <p className="lead">
             ¡Mi mamá es genial! Es muy buena conmigo, siempre me cuida y me apoya en todo lo que hago.
              Me encanta pasar tiempo con ella porque siempre me hace reír. Me lleva a los cumpleaños de mis amigos,
              juega conmigo y me ayuda con mis tareas. Además, cocina comidas riquísimas que me gustan mucho.
              ¡Estoy muy agradecido de tener una mamá tan maravillosa!
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
