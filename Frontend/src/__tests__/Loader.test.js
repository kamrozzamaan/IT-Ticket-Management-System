import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Loader from "../components/Loader";

describe("Unit testing for [Loader] component", () => {
  it("Should render the loader component with the correct content", () => {
    render(<Loader />);
    
    const spinner = screen.getByTestId("loader-spinner");
    const loadingText = screen.getByText("Loading...");

    expect(spinner).toBeInTheDocument();
    expect(loadingText).toBeInTheDocument();
  });
});
