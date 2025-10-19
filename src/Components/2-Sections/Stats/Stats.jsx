import { Container, Row } from "react-bootstrap";
import {
  faHandsHelping,
  faCalendarDay,
  faDove,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";


import {
  faKissWinkHeart,
  faSmileBeam,
} from "@fortawesome/free-regular-svg-icons";


import StatsCard from "./StatsCard";

const Stats = () => {
  const statsData = [
    { icon: faKissWinkHeart, value: "1 Mill.", label: "Besos que debo darle" },
    {
      icon: faHandsHelping,
      value: "500.000",
      label: "Abrazos que tengo para regalarle",
    },
    {
      icon: faSmileBeam,
      value: "1 Bill.",
      label: "Sonrisas que debo compartirle",
    },
    {
      icon: faCalendarDay,
      value: "365",
      label: "Días por año para hacerla feliz",
    },
    { icon: faDove, value: "7 días", label: "La debo ayudar por semana" },
    { icon: faHeart, value: "Infinito", label: "Es mi amor por ella" },
  ];

  return (
    <section className="stats py-5 text-bg-secondary">
      <Container>
        <Row className="g-0">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Stats;
