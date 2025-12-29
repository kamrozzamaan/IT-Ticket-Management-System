import * as Yup from "yup";

const ticketValidationSchema = Yup.object().shape({
  title: Yup.string()
    .required("Title is required")
    .min(5, "Title must be at least 5 characters")
    .max(15, "Title cannot be longer than 15 characters")
    .matches(/^[a-zA-Z0-9]+$/, "Title must be alphanumeric"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  priority: Yup.string()
    .oneOf(["HIGH", "MEDIUM", "LOW"])
    .required("Priority is required"),
  image: Yup.mixed(),
});

export default ticketValidationSchema;
