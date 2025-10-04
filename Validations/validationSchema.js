import * as Yup from "yup";

const validationSchema = Yup.object({
  nombres: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/, "Solo se permiten letras")
    .required("El nombre es obligatorio"),

  apellidos: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/, "Solo se permiten letras")
    .required("Los apellidos son obligatorios"),

  email: Yup.string()
    .email("Formato inválido")
    .required("El email es obligatorio"),

  
});

export default validationSchema;