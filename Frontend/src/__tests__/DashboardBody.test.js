import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";

import DashboardBody from "../components/DashboardBody";

describe("React unit testing for [DashboardBody] component", () => {
  const ticket = {
    ticketId: "123",
    employeeId: "456",
    ticketTitle: "Test Ticket",
    priority: "High",
    status: "Open"
  };

  const setSelectedTicket = jest.fn();
  const handleStatusChange = jest.fn();
  
  it("should renders the ticket details correctly", () => {
    render(
      <DashboardBody
        index={0}
        ticket={ticket}
        setSelectedTicket={setSelectedTicket}
        checkAdmin={true}
        handleStatusChange={handleStatusChange}
      />
    );

    expect(screen.getByText("456")).toBeInTheDocument();
    expect(screen.getByText("Test Ticket")).toBeInTheDocument();
    expect(screen.getByText("High")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });

  it("Should calls setSelectedTicket when ticket title is clicked", () => {
    render(
      <DashboardBody
        index={0}
        ticket={ticket}
        setSelectedTicket={setSelectedTicket}
        checkAdmin={true}
        handleStatusChange={handleStatusChange}
      />
    );

    const ticketTitle = screen.getByText("Test Ticket");
    ticketTitle.click();

    expect(setSelectedTicket).toHaveBeenCalledWith(ticket);
  });

  test("Should displays status dropdown for admin users", () => {
    const ticket = {
      ticketId: 123,
      employeeId: 456,
      ticketTitle: "Test Ticket",
      priority: "High",
      status: "Open"
    };
  
    const handleStatusChange = jest.fn();
  
    render(
      <DashboardBody
        index={0}
        ticket={ticket}
        setSelectedTicket={() => {}}
        checkAdmin={true}
        handleStatusChange={handleStatusChange}
      />
    );
  
    const openOption = screen.getByText(/Open/i);
  
    expect(openOption).toBeInTheDocument();
  });
  

  it("Should displays status text for non-admin users", () => {
    render(
      <DashboardBody
        index={0}
        ticket={ticket}
        setSelectedTicket={setSelectedTicket}
        checkAdmin={false}
        handleStatusChange={handleStatusChange}
      />
    );

    const statusText = screen.getByText("Open");
    expect(statusText).toBeInTheDocument();
  });
});
