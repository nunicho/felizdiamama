import { Container, Row, Col, Button } from "react-bootstrap";

const Styleshout = () => {
  return (
    <section className="styleshout text-bg-dark bg-gradient p-6 text-center">
      <Container>
        <Row>
          <Col xs={12}>
            <h1>Cuando el mundo supo que Cintia se convertía en mi mamá</h1>
            <hr className="w-25 mx-auto" />
            <p className="lead mb-5">
              Este video es único, mi mamá comunica que yo ya estoy en creciendo
              dentro de ella y que pronto los abuelos tendrán un nuevo nietito.
            </p>
            <Button
              href="https://www.youtube.com/watch?v=ULAC9HSZ_2c"
              target="_blank"
              className="btn-primary btn-lg text-uppercase px-5 mx-3 my-2"
            >
              Ver video
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Styleshout;
