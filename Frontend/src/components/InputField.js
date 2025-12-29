import { Form, Row, Col } from "react-bootstrap";
import { InputGroup } from "react-bootstrap";
import { useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs/index.js";

function FormGroup(props) {
  const {controlId,label,type,placeholder,value,onChange,errorMsg,children,disabled,readOnly} = props;
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Form.Group controlId={controlId} className="my-4" as={Row}>
      <Form.Label column md={3}>
        {label}
      </Form.Label>

      <Col md={9}>
        {type === "select" ? 
          <>
            <Form.Control
              as="select"
              value={value}
              onChange={onChange}
              className="form-control-lg list-group-item-dark"
              required
            >
              {children}
            </Form.Control>
          </>
        : type === "file" ? 
          <>
            <Form.Control
              type={type}
              onChange={onChange}
              placeholder={""}
              className="form-control-lg list-group-item-dark"
              accept="image/*"
            />
          </>
        : type === "password" ? 
        <>
          <InputGroup>
            <Form.Control
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={value}
              className="form-control-lg list-group-item-dark"
              onChange={onChange}
              required
            />
            <InputGroup.Text
              className="list-group-item-dark"
              onClick={toggleShowPassword}
            >
              {showPassword ? <BsEyeSlash /> : <BsEye />}
            </InputGroup.Text>
          </InputGroup>
        </>
        : <>
          <Form.Control
            as={type === "Description" ? "textarea" : "input"}
            type={type}
            placeholder={placeholder}
            value={value}
            className="form-control-lg list-group-item-dark"
            onChange={onChange}
            required
            readOnly={readOnly}
            disabled={disabled}
          />
        </>
        }
        <div className="error-msg-container">
          {errorMsg && <div className="error-msg">{errorMsg}</div>}
        </div>
      </Col>
    </Form.Group>
  );
}
export default FormGroup;
