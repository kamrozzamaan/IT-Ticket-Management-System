import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import DashboardStaus from "../components/DashboardStaus";

describe("Unit testing for [DashboardStaus] component", () => {
  beforeEach(() => {
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    console.error.mockRestore();
  });
  
  it("Should renders the Status text", () => {
    render(<DashboardStaus />);

    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("Should renders the filter dropdown", () => {
    render(<DashboardStaus />);

    const filterButton = screen.getByRole("button", { expanded: false });

    expect(filterButton).toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-node-access
    expect(filterButton.firstChild).toBeInTheDocument();
  });

  it("Should calls handleFilter when a filter is clicked", () => {
    const handleFilter = jest.fn();

    render(<DashboardStaus handleFilter={handleFilter} />);

    const filterButton = screen.getByRole("button", {
      label: "Filter by status",
    });
    fireEvent.click(filterButton);

    const openFilter = screen.getByText("Open");
    fireEvent.click(openFilter);

    expect(handleFilter).toHaveBeenCalledWith("Open");
  });
});
