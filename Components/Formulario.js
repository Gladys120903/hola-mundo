import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { TextField, Button, Container } from "@mui/material";
import validationSchema from "../Validations/validationSchema";

const Formulario = () => {
  //  Valores iniciales
  const initialValues = {
    nombres: "",
    apellidos: "",
    email: "",
  };

  //  Esquema de validación con Yup
  const validationSchema = Yup.object({
    nombres: Yup.string().required("El nombre es obligatorio").min(5, "Debe tener al menos 5 caracteres"),
    apellidos: Yup.string().required("Los apellidos son obligatorios").min(5, "Debe tener al menos 5 caracteres"),
    email: Yup.string().email("Formato inválido").required("El email es obligatorio"),
  });

  //  Función de envío
  const onSubmit = (values, { setSubmitting }) => {
    console.log("Formulario enviado con valores:", values);
    setSubmitting(false);
  };

  //  Inicialización con useFormik
  const formik = useFormik({
  initialValues: {
    nombres: "",
    apellidos: "",
    email: "",
    
  },

  validationSchema: validationSchema,
  onSubmit: (values, { setSubmitting, resetForm }) => {
    console.log("Formulario enviado con valores:", values);
    setSubmitting(false);
    resetForm();
  },
});

  return (
    <Container maxWidth="sm" className="mt-5">
      <h1 style={{ textAlign: "left" }}>Formulario</h1>
      <h2 style={{ textAlign: "left" }}>Mi primer Formulario con Formik</h2>
      
      <form onSubmit={formik.handleSubmit} style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <TextField
          fullWidth
          id="outlined-basic"
          name="nombres"
          label="Nombres"
          variant="outlined"
          value={formik.values.nombres}
          onChange={formik.handleChange}
          error={!!formik.errors.nombres}
          helperText={formik.errors.nombres}
          margin="normal"
        />
        <TextField
          fullWidth
          id="outlined-basic"
          name="apellidos"
          label="Apellidos"
          variant="outlined"
          value={formik.values.apellidos}
          onChange={formik.handleChange}
          error={!!formik.errors.apellidos}
          helperText={formik.errors.apellidos}
          margin="normal"
        />
        <TextField
          fullWidth
          id="outlined-basic"
          name="email"
          label="Correo Electrónico"
          variant="outlined"
          value={formik.values.email}
          onChange={formik.handleChange}
          error={!!formik.errors.email}
          helperText={formik.errors.email}
          margin="normal"
        />
        <Button type="submit" variant="contained" color="primary" fullWidth disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Enviando..." : "Enviar"}
        </Button>
      </form>
    </Container>
  );
};

export default Formulario;