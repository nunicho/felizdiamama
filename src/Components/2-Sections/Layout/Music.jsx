import { useState, useRef, useEffect } from "react";
import { Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause } from "@fortawesome/free-solid-svg-icons";

const Music = () => {
  const [isPlaying, setIsPlaying] = useState(false); // empieza pausado si autoplay falla
  const audioRef = useRef(new Audio("/dog.mpeg"));

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.7; // volumen más bajo
    audio.loop = true; // repetir infinitamente

    // Intentar autoplay al cargar
    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.log("Autoplay bloqueado:", err);
        setIsPlaying(false);
      }
    };

    playAudio();

    // Cleanup al desmontar
    return () => {
      audio.pause();
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => console.log(err));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <Button
      onClick={toggleMusic}
      variant="primary"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 1000,
        borderRadius: "50%",
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
    </Button>
  );
};

export default Music;
