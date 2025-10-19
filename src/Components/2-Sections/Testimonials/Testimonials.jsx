import { Container, Row } from "react-bootstrap";
import TestimonialCard from "./TestimonialCard";

import Pande from "../../../assets/images/Pande.jpeg";
import Filo from "../../../assets/images/Filo.jpeg";
import Rafa from "../../../assets/images/Rafa.jpg";
import SectionTitle from "../../1-Common/SectionTitle/SectionTitle";

export default function Testimonials() {
  const testimonials = [
    {
      img: Pande,
      text: "Aunque siempre haga pis en el living, ella me ama y me cuida; siempre me lleva a pasear en el auto.",
      author: "Pande",
    },
    {
      img: Filo,
      text: "Tengo un millón de años pero me sigue queriendo como si fuese un cachorro.",
      author: "Filo",
    },
    {
      img: Rafa,
      text: "Ella me da las mejores flores del jardín para que pueda comer",
      author: "Rafa",
    },
  ];

  return (
    <section className="testimonials mb-2  p-5">
      <Container>
        {/* Título */}

        <SectionTitle
          primaryTitle="Testimonios"
          secondaryTitle="Las mascotas de casa también la aman"
        />

        <Row>
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              img={t.img}
              text={t.text}
              author={t.author}
            />
          ))}
        </Row>
      </Container>
    </section>
  );
}
