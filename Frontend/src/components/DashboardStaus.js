import React from "react";
import { Dropdown, DropdownButton } from "react-bootstrap";
import { BiFilter, BiFilterAlt } from "react-icons/bi/index.js";

const DashboardStaus = ({ filter, handleFilter }) => {
  return (
    <div className="col fw-bold d-flex justify-content-left align-items-center me-2">
      Status
      <div className="d-flex flex-column align-items-center">
        <DropdownButton
          variant=""
          title={
            filter === "All" ? (
              <BiFilterAlt />
            ) : (
              <BiFilter className="bg-secondary" />
            )
          }
          id="filter-dropdown"
        >
          <Dropdown.Item onClick={() => handleFilter("All")}>All</Dropdown.Item>
          <Dropdown.Item onClick={() => handleFilter("Open")}>
            Open
          </Dropdown.Item>
          <Dropdown.Item onClick={() => handleFilter("Closed")}>
            Closed
          </Dropdown.Item>
          <Dropdown.Item onClick={() => handleFilter("In Progress")}>
            In Progress
          </Dropdown.Item>
        </DropdownButton>
      </div>
    </div>
  );
};

export default DashboardStaus;
