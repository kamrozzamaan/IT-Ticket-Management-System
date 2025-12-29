import * as Yup from "yup";
import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import ticketValidationSchema from "../schema/TicketSchema.js";
import FormGroup from "./InputField.js";
import SubmitButton from "./SubmitButton.js";
import { EMPLOYEE_TICKETS_PATH } from "../routes/Paths.js";
import { apiShowAllTicketsForEmployeeUrl } from "../backendUrl/AllTickets.js";
import apiPostService from "../services/ApiService/apiPostService.js";
import successfulToast from "../services/ToastNotification/successfulToast.js";
import "./Style.css";

const TicketCreationPage = () => {
  const navigate = useNavigate();
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  const employeeId = useSelector(state => state.postReducer.employeeId);
  const url = apiShowAllTicketsForEmployeeUrl(employeeId)

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("priority", priority);
    formData.append("image", image);

    const formValues = Object.fromEntries(formData.entries());

    try {
      await ticketValidationSchema.validate(formValues, { abortEarly: false });
      setErrors({});
      
      const response = await apiPostService(url,formValues);

      if (response.status === 201) {
        setTitle("");
        setDescription("");
        setPriority("");
        setImage(null);
        
        successfulToast("Ticket Created Successfully");
        
        navigate(EMPLOYEE_TICKETS_PATH);
      } else {
        const error = response.data;
        throw new Error(error);
      }
    } catch (error) {
      if (error instanceof Yup.ValidationError) {

        const validationErrors = {};

        error.inner.forEach((innerError) => {
          validationErrors[innerError.path] = innerError.message;
        });

        setErrors(validationErrors);
      } else {
        alert(error.response);
      }
    }
  };

  const handleImageChange = (event) => {
    setImage(event.target.files[0]);
  };

  return (
    <div className="container col-md-7 mx-auto">
      <h3 className="text-center my-4">CREATE TICKET</h3>
      <Form onSubmit={handleSubmit}>

        <FormGroup
          controlId="title"
          label="Title:"
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          errorMsg={errors.title}
        />

        <FormGroup
          controlId="description"
          label="Description:"
          type="Description"
          placeholder="Enter Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          errorMsg={errors.description}
        />
      
        <FormGroup
          controlId="priority"
          label="Priority Level:"
          type="select"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          errorMsg={errors.isAdmin}
        >
          <option value=""></option>
          <option value="LOW">LOW</option>
          <option value="HIGH">HIGH</option>
          <option value="MEDIUM">MEDIUM</option>
        </FormGroup>

        <FormGroup
          controlId="employeeID"
          label="Employee ID:"
          type="text"
          value={employeeId}
          disabled={true}
          readOnly={false} 
        />

        <FormGroup
          controlId="image"
          label="Image:"
          type="file"
          onChange={handleImageChange}
          errorMsg={errors.image}
        />
      <SubmitButton></SubmitButton>
      </Form>
    </div>
  );
};

export default TicketCreationPage;
