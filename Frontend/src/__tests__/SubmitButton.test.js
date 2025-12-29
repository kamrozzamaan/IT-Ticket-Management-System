import React from "react";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';

import SubmitButton from "../components/SubmitButton";

describe("Unit testing for [SubmitButton] component", () => {

  it("Should render a button with [Submit] text", () => {
    render(<SubmitButton />);

    const submitButton = screen.getByText("Submit");

    expect(submitButton).toBeInTheDocument();
  });

  it("Should have the [primary] variant", () => {
    render(<SubmitButton />);

    const submitButton = screen.getByText("Submit");

    expect(submitButton).toHaveClass("btn-primary");
  });

  it("Should have the [btn-lg] class", () => {
    render(<SubmitButton />);

    const submitButton = screen.getByText("Submit");
    
    expect(submitButton).toHaveClass("btn-lg");
  });
});
