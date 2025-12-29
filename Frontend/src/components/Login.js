import * as Yup from "yup";
import axios from "axios";
import React, { useState } from "react";
import { Form} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { setEmployeeId, setAdmin } from "../services/Action/action.js";
import authSchema from "../schema/AuthSchema.js";
import FormGroup from "./InputField.js";
import SubmitButton from "./SubmitButton.js";
import { EMPLOYEE_TICKETS_PATH} from "../routes/Paths.js";
import { apiLoginUrl } from "../backendUrl/LoginUrl.js";
import "./Style.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formValues = {
      email: email,
      password: password,
    };

    try {
      await authSchema.validate(formValues, { abortEarly: false });
      setErrors({});
      const response = await axios.post(
        apiLoginUrl,
        formValues,
        { withCredentials: true }
      );
      if (response.status === 200) {
        setEmail("");
        setPassword("");
      
        const {admin, employeeId } = response.data;
        dispatch(setEmployeeId(employeeId));
        dispatch(setAdmin(admin));
        navigate(EMPLOYEE_TICKETS_PATH);
      } else {
        const error = response.data;
        alert(error.message);
      }
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const validationErrors = {};
        error.inner.forEach((innerError) => {
          validationErrors[innerError.path] = innerError.message;
        });
        setErrors(validationErrors);
      } else {
        alert(error.response.data);
      }
    }
  };
  
  return (
    <div className="container col-md-6 mx-auto">
      <h1 className="text-center">Login</h1>

      <Form onSubmit={handleSubmit}>
        <FormGroup
          controlId="email"
          label="Email address:"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          errorMsg={errors.email}
        />
        
        <FormGroup
          controlId="password"
          label="Password"
          type="password"
          placeholder="Enter Password:"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          errorMsg={errors.password}
        />

        <SubmitButton></SubmitButton>

      </Form>
    </div>
  );
};

export default Login;
