import * as Yup from "yup";
import axios from "axios";
import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import authSchema from "../schema/AuthSchema.js";
import FormGroup from "./InputField.js";
import SubmitButton from "./SubmitButton.js";
import { LOGIN_PATH } from "../routes/Paths.js";
import { apiRegistrationUrl } from "../backendUrl/ResigtrationUrl.js";
import "./Style.css";

const Registration = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setisAdmin] = useState("");
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formValues = {
      name: name,
      email: email,
      password: password,
      isAdmin: isAdmin,
    };

    try {
      await authSchema.validate(formValues, { abortEarly: false });
      setErrors({});
      const response = await axios.post(
        apiRegistrationUrl,
        formValues
      );
      if (response.status === 201) {
        navigate(LOGIN_PATH);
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
      <h1 className="text-center">Registration</h1>
      <Form onSubmit={handleSubmit}>

        <FormGroup
          controlId="name"
          label="Name:"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          errorMsg={errors.name}
        />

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

        <FormGroup
          controlId="isAdmin"
          label="Admin status:"
          type="select"
          value={isAdmin}
          onChange={(event) => setisAdmin(event.target.value)}
          errorMsg={errors.isAdmin}
        >
          <option value="">Select admin status</option>
          <option value="true">True</option>
          <option value="false">False</option>
        </FormGroup>

        <SubmitButton></SubmitButton>
      </Form>
    </div>
  );
};

export default Registration;
