import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";

import Dialog from "../components/DialogBox";
import apiGetService from "../services/ApiService/apiGetService";

jest.mock("../services/ApiService/apiGetService");

describe("Unit testing for [Dialog] component", () => {
  const selectedTicket = {
    ticketId: 1,
    ticketTitle: "Test Ticket",
    ticketDescription: "This is a test ticket",
    imageName: "test-image.jpg",
  };
  const setSelectedTicket = jest.fn();
  const employeeId = 123;

  beforeEach(() => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
  });

  afterEach(() => {
    console.error.mockRestore();
  });

  it("Should renders the ticket [title] and [description]", () => {
    render(
      <Dialog
        selectedTicket={selectedTicket}
        setSelectedTicket={setSelectedTicket}
        employeeId={employeeId}
      />
    );

    expect(screen.getByText(selectedTicket.ticketTitle)).toBeInTheDocument();
    expect(screen.getByText(selectedTicket.ticketDescription)).toBeInTheDocument();
  });

  it('Should renders [No image available] if no image available', async () => {
    render(
      <Dialog
        selectedTicket={selectedTicket}
        setSelectedTicket={setSelectedTicket}
        employeeId={employeeId}
      />
    );

    await waitFor(() => expect(apiGetService).toBeCalledTimes(1));

    expect(screen.getByText("No image available")).toBeInTheDocument();
  });

  it("Should calls [setSelectedTicket] with null when close button is clicked", () => {
    render(
      <Dialog
        selectedTicket={selectedTicket}
        setSelectedTicket={setSelectedTicket}
        employeeId={employeeId}
      />
    );

    userEvent.click(screen.getByRole("button", { name: /close/i }));

    expect(setSelectedTicket).toBeCalledWith(null);
  });
});
