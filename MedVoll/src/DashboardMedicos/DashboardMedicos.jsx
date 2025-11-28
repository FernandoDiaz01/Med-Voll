import React, { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api"; // Asegúrate de que tu axios esté configurado
import styles from "./medico.module.css"; // Importa el archivo CSS Modules

const Medico = () => {
  const [medicos, setMedicos] = useState([]);
  const [isFormVisible, setFormVisible] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Hook para el formulario
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleSubmitForm = async (data) => {
    const formData = {
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono,
      documento: data.documento || "Desconocido", // Valor predeterminado
      especialidad: data.especialidad,
      direccion: data.direccion || { // Valor predeterminado para la dirección
        calle: "Desconocido",
        distrito: "Desconocido",
        ciudad: "Desconocida",
        numero: "Desconocido",
        complemento: "Desconocido"
      }
    };
    
    try {
      const response = await api.post("/medicos", formData, { withCredentials: true });
      console.log(response);
      setSuccess("Médico creado con éxito!");
      setFormVisible(false);
    } catch (error) {
      console.log(error);
      setError("Hubo un error al crear el médico.");
    }
  };

  const handleSubmitMedicos = async () => {
    try {
      const response = await api.get("/medicos", { withCredentials: true });
      setMedicos(response.data.content);
      console.log(response)
    } catch (error) {
      setError("Hubo un error al cargar los médicos");
      console.error("Error en obtener los médicos", error);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Lista de Médicos</h2>
      <button onClick={handleSubmitMedicos} className={styles.viewButton}>
        Ver Médicos
      </button>
      <button className={styles.addButton} onClick={() => setFormVisible(true)}>
        Crear Médico
      </button>

      {/* El formulario se muestra u oculta con una transición de CSS */}
      <div
        className={`${styles.formContainer} ${isFormVisible ? styles.visible : ""}`}
      >
        <h3 className={styles.formTitle}>Crear Nuevo Médico</h3>
        <form onSubmit={handleSubmit(handleSubmitForm)} className={styles.form}>
          <div>
            <label>Nombre</label>
            <input
              {...register("nombre", { required: "Este campo es obligatorio" })}
              placeholder="Nombre del médico"
              className={styles.inputField}
            />
            {errors.nombre && <p>{errors.nombre.message}</p>}
          </div>
          <div>
            <label>Especialidad</label>
            <select
              {...register("especialidad", { required: "Este campo es obligatorio" })}
              className={styles.selectField}
            >
              <option value="">Seleccionar Especialidad</option>
              <option value="Cardiología">Cardiología</option>
              <option value="Ginecología">Ginecología</option>
              <option value="Ortopedia">Ortopedia</option>
              <option value="Pediatría">Pediatría</option>
            </select>
            {errors.especialidad && <p>{errors.especialidad.message}</p>}
          </div>
          <div>
            <label>Teléfono</label>
            <input
              {...register("telefono", { required: "Este campo es obligatorio" })}
              placeholder="Número de teléfono"
              className={styles.inputField}
            />
            {errors.telefono && <p>{errors.telefono.message}</p>}
          </div>
          <div>
            <label>Email</label>
            <input
              type="text"
              {...register("email", { required: "Este campo es obligatorio" })}
              placeholder="Correo electrónico"
              className={styles.inputField}
            />
            {errors.email && <p>{errors.email.message}</p>}
          </div>
          <button type="submit" className={styles.submitButton}>
            Crear Médico
          </button>
        </form>
        {error && <p className={styles.errorMessage}>{error}</p>}
        {success && <p className={styles.successMessage}>{success}</p>}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Especialidad</th>
            <th>Teléfono</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {medicos.map((medico) => (
            <tr key={medico.id}>
              <td>{medico.nombre}</td>
              <td>{medico.especialidad}</td>
              <td>{medico.telefono}</td>
              <td>{medico.email}</td>
              <td>
                <button className={styles.editButton}>Editar</button>
                <button className={styles.deleteButton}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Medico;
