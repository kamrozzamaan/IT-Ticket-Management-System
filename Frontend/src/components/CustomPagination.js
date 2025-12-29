import React, { useEffect } from "react";
import { Pagination } from "react-bootstrap";

import "./Style.css";

const CustomPagination = ({ page, setPage, total, limit, setLimit }) => {
  const totalPage = Math.ceil(total / limit);
  const limitArray = [5, 10, 15, 20, 30, 50];

  useEffect(() => {
    const newTotalPage = Math.ceil(total / limit);

    if (newTotalPage < page) {
      setPage(newTotalPage);
    }
  }, [limit, total, page, setPage]);

  const paginationPages = () => {
    const items = [];

    const previousPage = Math.max(1, page - 1);
    const nextPage = Math.min(totalPage, page + 1);

    if (previousPage > 1) {
      items.push(
        <Pagination.Ellipsis key="start-ellipsis" disabled />
      );
    }

    for (let i = previousPage; i <= nextPage; i++) {
      items.push(
        <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
          {i}
        </Pagination.Item>
      );
    }

    if (nextPage < totalPage) {
      items.push(
        <Pagination.Ellipsis key="end-ellipsis" disabled />
      );
    }

    return items;
  };

  const handlePrevClick = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleLimitSelect = (e) => {
    const value = e.target.value;
    setLimit(value);
  };

  const handleNextClick = () => {
    if (page < totalPage) {
      setPage(page + 1);
    }
  };

  return (
    <div className="d-flex justify-content-end mt-4 align-items-center">
      <Pagination>
        <Pagination.First onClick={() => setPage(1)} data-testid="first" />

        {page !== 1 && (
          <>
            <Pagination.Prev onClick={handlePrevClick} data-testid="previous" />
          </>
        )}

        {paginationPages()}

        {page !== totalPage && (
          <>
            <Pagination.Next onClick={handleNextClick} data-testid="next" />
          </>
        )}

        <Pagination.Last onClick={() => setPage(totalPage)} data-testid="last" />

        <select value={limit} onChange={(event) => handleLimitSelect(event)}>
          {limitArray.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Pagination>
    </div>
  );
};

export default CustomPagination;
