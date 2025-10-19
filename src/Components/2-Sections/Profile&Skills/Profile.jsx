import { ListGroup } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faCalendar,
  faBuilding,
  faHome,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const Profile = () => {
  return (
    <div>
      <h3 className="text-uppercase fw-bold">Perfil</h3>
      <p>
        Información sobre ella.
      </p>
      <ListGroup variant="flush">
        <ListGroup.Item className="mb-3">
          <h5 className="text-transform">
            <FontAwesomeIcon icon={faUser} className="text-primary me-2" />
            Nombre Completo:
          </h5>
          <p>Cintia Anabell Nagy</p>
        </ListGroup.Item>
        <ListGroup.Item className="mb-3">
          <h5 className="text-transform">
            <FontAwesomeIcon icon={faCalendar} className="text-primary me-2" />
            Fecha de nacimiento:
          </h5>
          <p>29 de marzo de 1982</p>
        </ListGroup.Item>
        <ListGroup.Item className="mb-3">
          <h5 className="text-transform">
            <FontAwesomeIcon icon={faBuilding} className="text-primary me-2" />
            Profesión:
          </h5>
          <p>Licenciada en Ciencias de la Educación, Seño y Preceptora</p>
        </ListGroup.Item>
        <ListGroup.Item className="mb-3">
          <h5 className="text-transform">
            <FontAwesomeIcon icon={faHome} className="text-primary me-2" />
            Dirección:
          </h5>
          <p>Olivares 4711, Córdoba</p>
        </ListGroup.Item>
        <ListGroup.Item className="mb-3">
          <h5 className="text-transform">
            <FontAwesomeIcon icon={faEnvelope} className="text-primary me-2" />
            Email:
          </h5>
          <p>cin_nagy@hotmail.com</p>
        </ListGroup.Item>
      </ListGroup>
    </div>
  );
};

export default Profile;
