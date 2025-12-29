import React from 'react';
import { Spinner } from "react-bootstrap";

const Loader = () => {
    return (
        <div className="d-flex align-items-center gap-1">
          <Spinner animation="border" size="sm" data-testid="loader-spinner" />
          <span>Loading...</span>
        </div>
    );
};

export default Loader;
