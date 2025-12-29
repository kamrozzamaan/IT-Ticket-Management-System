import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import ImportCsvButton from "../components/ImportCsvButton";

describe("Unit testing for [ImportCsvButton] component", () => {
  const setcsvFileExist = jest.fn();
  const setcsvFileInJson = jest.fn();

  it("Should display the import button", () => {
    render(
      <ImportCsvButton
        setcsvFileExist={setcsvFileExist}
        setcsvFileInJson={setcsvFileInJson}
      />
    );
    const buttonElement = screen.getByText(/Import/i);
    expect(buttonElement).toBeInTheDocument();
  });
});
