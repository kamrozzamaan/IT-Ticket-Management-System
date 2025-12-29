import React from "react";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';

import DashboardHeader from "../components/DashboardHeader";

describe("Unit testing for [DashboardHeader] component", () => {
  const mockHandleEmpIdSort = jest.fn();
  const mockHandlePrioritySort = jest.fn();
  const mockHandleFilter = jest.fn();

  const props = {
    handleEmpIdSort: mockHandleEmpIdSort,
    checkAdmin: true,
    empIdSortOrder: "asc",
    handlePrioritySort: mockHandlePrioritySort,
    prioritySortOrder: "desc",
    handleFilter: mockHandleFilter,
    filter: "all",
  };

  it("Renders all necessary components", () => {
    render(<DashboardHeader {...props} />);

    expect(screen.getByText("EmployeeId")).toBeInTheDocument();
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Priority")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("Calls [handleEmpIdSort] on clicking the [EmployeeId] column", () => {
    render(<DashboardHeader {...props} />);

    const empIdColumn = screen.getByText("EmployeeId");

    empIdColumn.click();

    expect(mockHandleEmpIdSort).toHaveBeenCalled();
  });

  it("Calls [handlePrioritySort] on clicking the [Priority] column", () => {
    render(<DashboardHeader {...props} />);

    const priorityColumn = screen.getByText("Priority");
    
    priorityColumn.click();

    expect(mockHandlePrioritySort).toHaveBeenCalled();
  });

});
