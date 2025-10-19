import { Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ServiceCard = ({ icon, title, description }) => {
  return (
    <Col md={4} className="text-center mb-4">
      <FontAwesomeIcon icon={icon} className="fa-3x text-primary mb-3" />
      <h3 className="fs-3">{title}</h3>
      <hr className="w-25 mx-auto" />
      <p className="fs-5">{description}</p>
    </Col>
  );
};

export default ServiceCard;
