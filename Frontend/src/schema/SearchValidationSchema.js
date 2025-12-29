import * as Yup from "yup";

const searchValidationSchema = Yup.object().shape({
  title: Yup.string()
    .max(15, "Lengths exceed")
    .matches(/^[a-zA-Z0-9]*$/, "Title must be alphanumeric"),
});

export default searchValidationSchema;