import React from 'react';
import { TiArrowSortedDown, TiArrowSortedUp, TiArrowUnsorted } from 'react-icons/ti/index.js';

const SortableColumn = ({ label, sortOrder, onClick, checkAdmin }) => {
    return (
      <div
        className="col d-flex justify-content-left align-items-center fw-bold me-2"
        onClick={onClick}
        style={{ cursor: "pointer" }}
      >
        {label}
        {checkAdmin && (
          <div className="d-flex flex-column align-items-center">
            {sortOrder === "asc" && <TiArrowSortedUp/>}
            {sortOrder === "desc" && <TiArrowSortedDown />}
            {sortOrder === "emp_id_asc" && <TiArrowSortedUp />}
            {sortOrder === "emp_id_desc" && <TiArrowSortedDown />}
            {sortOrder === null && <TiArrowUnsorted />}
          </div>
        )}
      </div>
    );
};

export default SortableColumn;