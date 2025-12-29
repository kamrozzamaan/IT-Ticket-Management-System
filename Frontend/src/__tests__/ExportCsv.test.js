import React from "react";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';

import ExportCsvButton from "../components/ExportCsvButton";

describe("Unit testing for [ExportCsvButton] component", () => {
  const employeeId = 1;
  const totalTicket = 10;

  it("Should displays the export button", () => {
    render(
      <ExportCsvButton employeeId={employeeId} totalTicket={totalTicket} />
    );
    const buttonElement = screen.getByText(/Export/i);
    expect(buttonElement).toBeInTheDocument();
  });
});
