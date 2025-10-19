import { Container, Row } from "react-bootstrap";
import { faBed, faPencilAlt, faSmile } from "@fortawesome/free-solid-svg-icons";
import SectionTitle from "../../1-Common/SectionTitle/SectionTitle";
import ServiceCard from "./ServiceCard";

const MyServices = () => {
  const services = [
    {
      icon: faBed,
      title: "Ordenar mi habitación",
      description:
        "Tengo que mantener mi espacio limpio y ordenado para que mi mamá se sienta bien y feliz.",
    },
    {
      icon: faPencilAlt,
      title: "Hacer mis tareas",
      description:
        "Hacer mis tareas a tiempo es importante para que mi mamá no se preocupe y pueda descansar tranquila.",
    },
    {
      icon: faSmile,
      title: "Portarme bien",
      description:
        "Portarme bien con mis amigos y familiares hace que mi mamá se sienta orgullosa de mí.",
    },
  ];

  return (
    <section className="services text-bg-dark py-5 position-relative">
      <Container>
        
        {/* Título */}
        <SectionTitle
          primaryTitle="Cuidando a mi mamá"
          secondaryTitle="Cómo la ayudo cada día  "
        />
  

        {/* Cards */}
        <Row>
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default MyServices;
