import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";

import CustomPagination from "../components/CustomPagination";

describe("Unit testing for [CustomPagination] component", () => {
  const props = {
    page: 2,
    setPage: jest.fn(),
    total: 100,
    limit: 10,
    setLimit: jest.fn(),
  };

  it("Should renders the correct number of [pages]", () => {
    render(<CustomPagination {...props} />);

    const pageButtons = screen.getAllByRole("button");

    const expectedPageButtons = 5;

    expect(pageButtons.length).toBe(expectedPageButtons + 1);
  });

  it("Should calls [setPage] with the correct page number when a page button is clicked", () => {
    render(<CustomPagination {...props} />);

    const pageButton = screen.getByText("2");

    fireEvent.click(pageButton);

    expect(props.setPage).toHaveBeenCalledWith(2);
  });

  it("Should calls [setLimit] with the correct limit when a limit option is selected", () => {
    render(<CustomPagination {...props} />);

    const limitSelect = screen.getByRole("combobox");

    fireEvent.change(limitSelect, { target: { value: "20" } });

    expect(props.setLimit).toHaveBeenCalledWith("20");
  });

  it("Should render [Prev] button icon when in pagination", () => {
    render(<CustomPagination {...props} />);

    const prevButton = screen.getByTestId("previous");

    expect(prevButton).toHaveClass("page-link");
  });

  it("Should render [Next] button icon when in pagination", () => {
    render(<CustomPagination {...props} />);

    const nextButton = screen.getByTestId("next");

    expect(nextButton).toHaveClass("page-link");
  });

  it("Should render [Last page] icon when in pagination", () => {
    render(<CustomPagination {...props} />);

    const lastButton = screen.getByTestId("last");

    expect(lastButton).toHaveClass("page-link");
  });

  it("Should render [First] page icon when in pagination", () => {
    render(<CustomPagination {...props} />);

    const firstButton = screen.getByTestId("first");

    expect(firstButton).toHaveClass("page-link");
  });

  it("Should renders the [limit] select element", () => {
    render(<CustomPagination {...props} />);

    const limitSelect = screen.getByRole("combobox");

    expect(limitSelect).toBeInTheDocument();
  });
});
