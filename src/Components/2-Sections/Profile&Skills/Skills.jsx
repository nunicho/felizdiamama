import { ProgressBar } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const skills = [
  { name: "Ser buena mamá", value: 100 },
  { name: "Cocinarme cosas ricas", value: 95 },
  { name: "Ayudarme en las tareas", value: 90 },
  { name: "Enseñarme a ser mejor persona", value: 100 },
  { name: "Arreglarme la ropa", value: 90 },
  { name: "Jugar conmigo", value: 90 },
  { name: "Prepararme para ir al cole", value: 80 },
];

const Skills = () => {
  return (
    <div>
      <h3 className="text-uppercase fw-bold">Habilidades</h3>
      <p>
        ¡Ella es buena en todo! 😉
      </p>
      {skills.map((skill, idx) => (
        <div key={idx} className="mb-4">
          <h5>
            <FontAwesomeIcon icon={faCheck} className="me-2" />
            {skill.name}
          </h5>
          <ProgressBar now={skill.value} label={`${skill.value}%`} />
        </div>
      ))}
    </div>
  );
};

export default Skills;
