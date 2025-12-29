import React from "react";
import { FaSearch } from "react-icons/fa/index.js";

import "./Style.css";

const SearchingTicket = ({ searchQuery, setSearchQuery, errorMsg }) => {
  const handleInputChange = (event) => {
    setSearchQuery(event.target.value);
  };
  return (
    <>
      <div className="d-flex align-items-center">
        <FaSearch data-testid="search-icon" />
        <input
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          placeholder="Search..."
          className="ms-2 csvButton"
        />
      </div>
      <div className="error-msg-container">
          {errorMsg && <div className="error-msg mx-3">{errorMsg}</div>}
      </div>
    </>
  );
};

export default SearchingTicket;
