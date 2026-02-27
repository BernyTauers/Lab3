import { useState } from "react";
import { useForm } from "../hooks/useForm";

const initialData = {
  matricula: "",
  nombre: "",
  apellidos: "",
  edad: "",
  universidad: "",
  carrera: "",
};

export const Lab3Form = () => {
  const { formState, onInputChange, resetForm } = useForm(initialData);
  const [submitted, setSubmitted] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(formState);
  };

  return (
    <>
      <h1>Lab 3 Form con Hook</h1>
      <hr />

      <form onSubmit={onSubmit}>
        <input
          type="text"
          className="form-control"
          placeholder="Matrícula"
          name="matricula"
          value={formState.matricula}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mt-2"
          placeholder="Nombre"
          name="nombre"
          value={formState.nombre}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mt-2"
          placeholder="Apellidos"
          name="apellidos"
          value={formState.apellidos}
          onChange={onInputChange}
        />

        <input
          type="number"
          className="form-control mt-2"
          placeholder="Edad"
          name="edad"
          value={formState.edad}
          onChange={onInputChange}
          min="0"
        />

        <input
          type="text"
          className="form-control mt-2"
          placeholder="Universidad"
          name="universidad"
          value={formState.universidad}
          onChange={onInputChange}
        />

        <input
          type="text"
          className="form-control mt-2"
          placeholder="Carrera"
          name="carrera"
          value={formState.carrera}
          onChange={onInputChange}
        />

        <div className="d-flex gap-2 mt-3">
          <button type="submit" className="btn btn-primary">
            Enviar
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => {
              resetForm();
              setSubmitted(null);
            }}
          >
            Limpiar
          </button>
        </div>
      </form>

      <hr />

      {submitted && (
        <div className="mt-3">
          <h4>Contenido de los inputs:</h4>

          <p>
            <b>Matrícula:</b> {submitted.matricula}
          </p>
          <p>
            <b>Nombre:</b> {submitted.nombre}
          </p>
          <p>
            <b>Apellidos:</b> {submitted.apellidos}
          </p>
          <p>
            <b>Edad:</b> {submitted.edad}
          </p>
          <p>
            <b>Universidad:</b> {submitted.universidad}
          </p>
          <p>
            <b>Carrera:</b> {submitted.carrera}
          </p>
        </div>
      )}
    </>
  );
};