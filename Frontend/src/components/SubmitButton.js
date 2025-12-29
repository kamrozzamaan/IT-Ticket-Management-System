import React from "react";
import { Row, Col, Button } from "react-bootstrap";

function SubmitButton() {
  return (
    <Row>
      <Col md={12} className="text-center my-4">
        <Button variant="primary" type="submit" className="btn-lg">
          Submit
        </Button>
      </Col>
    </Row>
  );
}

export default SubmitButton;