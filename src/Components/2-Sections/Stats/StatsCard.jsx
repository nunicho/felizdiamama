import { Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const StatsCard = ({ icon, value, label }) => {
  return (
    <Col md={4} lg={2}>
      <div className="stat text-center border-end border-dark p-3">
        <FontAwesomeIcon icon={icon} className="fa-3x mb-3" />
        <p className="fs-3">{value}</p>
        <h3 className="fs-5 text-uppercase">{label}</h3>
      </div>
    </Col>
  );
};

export default StatsCard;
