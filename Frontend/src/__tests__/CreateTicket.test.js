import React from "react";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { Provider } from "react-redux";
import { BrowserRouter as Router } from "react-router-dom";

import store from "../store/store";
import TicketCreationPage from "../components/CreateTicket";

describe("Unit testing for [TicketCreationPage] page", () => {
  beforeEach(() => {
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    console.error.mockRestore();
  });
  it("Should [render] the [form] correctly", () => {
    render(
      <Router>
        <Provider store={store}>
          <TicketCreationPage />
        </Provider>
      </Router>
    );
    expect(screen.getByText("CREATE TICKET")).toBeInTheDocument();
    expect(screen.getByLabelText("Title:")).toBeInTheDocument();
    expect(screen.getByLabelText("Description:")).toBeInTheDocument();
    expect(screen.getByLabelText("Priority Level:")).toBeInTheDocument();
    expect(screen.getByLabelText("Employee ID:")).toBeInTheDocument();
    expect(screen.getByLabelText("Image:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("Should submit the [form] successfully with valid input data", async () => {
    const mockApiPostService = jest.fn(() => Promise.resolve({ status: 201 }));

    render(
      <Router>
        <Provider store={store}>
          <TicketCreationPage apiPostService={mockApiPostService} />
        </Provider>
      </Router>
    );

    const titleInput = screen.getByLabelText("Title:");
    const descriptionInput = screen.getByLabelText("Description:");
    const priorityInput = screen.getByLabelText("Priority Level:");
    const imageInput = screen.getByLabelText("Image:");
    const submitButton = screen.getByRole("button", { name: "Submit" });

    const titleValue = "Test title";
    const descriptionValue = "Test description";
    const priorityValue = "LOW";
    const imageValue = new File(["test image"], "test.jpg", {
      type: "image/jpeg",
    });

    fireEvent.change(titleInput, { target: { value: titleValue } });
    fireEvent.change(descriptionInput, { target: { value: descriptionValue } });
    fireEvent.change(priorityInput, { target: { value: priorityValue } });
    fireEvent.change(imageInput, { target: { files: [imageValue] } });

    fireEvent.click(submitButton);

    await waitFor(() => expect(window.location.pathname).toBe("/"));
    
    expect(titleInput).toHaveValue("Test title");
    expect(descriptionInput).toHaveValue("Test description");
    expect(priorityInput).toHaveValue("LOW");
  });
});
