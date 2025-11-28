import { useNavigate } from "react-router-dom";
import styles from "./Presentation.module.css";

export const Presentation = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Bienvenidos a Voll Med</h1>
        <p className={styles.description}>
          Tu obra social de confianza, brindando salud y bienestar para ti y tu
          familia. Contamos con una red de profesionales comprometidos con tu
          bienestar y atención de calidad.
        </p>
        <button className={styles.button} onClick={() => navigate("/login")}>
          Iniciar Sesión
        </button>
      </div>
    </div>
  );
};
