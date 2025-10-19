import React, { useState } from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import FsLightbox from "fslightbox-react";
import SectionTitle from "../../1-Common/SectionTitle/SectionTitle";

import constelaciones from "../../../assets/images/constelaciones.png";
import belgrano from "../../../assets/images/belgrano.jpg";
import quevedo from "../../../assets/images/quevedo.jpg";
import coser from "../../../assets/images/coser.jpg";
import tlc from "../../../assets/images/tlc.jpg";
import phone from "../../../assets/images/phone.jpg";

const slides = [constelaciones, belgrano, quevedo, coser, tlc, phone];

const Portfolio = () => {
  const [toggler, setToggler] = useState(false);
  const [slide, setSlide] = useState(1);

  return (
    <section className="portfolio py-5 bg-light">
      <Container>

        {/* Título */}
        <SectionTitle
          primaryTitle="Lo que le gusta a mi mamá"
          secondaryTitle="Ella disfruta de estas cosas"
        />
  
        {/* Grid de proyectos */}
        <Row>
          {slides.map((src, index) => (
            <Col md={6} className="mb-4" key={index}>
              <div className="project shadow-lg rounded-5">
                <Image
                  src={src}
                  alt={`Project ${index + 1}`}
                  className="img-fluid rounded-3"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setSlide(index + 1);
                    setToggler(!toggler);
                  }}
                />
              </div>
            </Col>
          ))}
        </Row>

        {/* Lightbox */}
        <FsLightbox
          toggler={toggler}
          sources={slides}
          slide={slide}
          types={slides.map(() => "image")}
        />
      </Container>
    </section>
  );
};

export default Portfolio;
