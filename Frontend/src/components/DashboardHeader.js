import React from "react";

import SortableColumn from "./SortableColumn.js";
import DashboardStaus from "./DashboardStaus.js";

const DashboardHeader = (props) => {
  const {
    handleEmpIdSort,
    checkAdmin,
    empIdSortOrder,
    handlePrioritySort,
    prioritySortOrder,
    handleFilter,
    filter,
  } = props;

  return (
    <div>
      <div className="row row-scroll">
        <SortableColumn
          label="EmployeeId"
          sortOrder={empIdSortOrder}
          onClick={handleEmpIdSort}
          checkAdmin={checkAdmin}
        />

        <div className="col fw-bold d-flex justify-content-left align-items-center me-2">
          Title
        </div>

        <SortableColumn
          label="Priority"
          sortOrder={prioritySortOrder}
          onClick={handlePrioritySort}
          checkAdmin={true}
        />

        <DashboardStaus filter={filter} handleFilter={handleFilter} />

        <hr className="border border-dark border-1 my-0" />
      </div>
    </div>
  );
};

export default DashboardHeader;
