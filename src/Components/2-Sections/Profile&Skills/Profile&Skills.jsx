import { Container, Row, Col } from "react-bootstrap";
import Profile from "./Profile";
import Skills from "./Skills";

const ProfileAndSkills = () => {
  return (
    <section className="profile my-6 ">
      <Container>
        <Row className="mb-4">
          <Col md={6}>
            <Profile />
          </Col>
          <Col md={6}>
            <Skills />
          </Col>
        </Row>


      </Container>
    </section>
  );
};

export default ProfileAndSkills;
