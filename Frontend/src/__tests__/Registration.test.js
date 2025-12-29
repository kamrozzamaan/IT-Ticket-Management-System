import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "@testing-library/jest-dom/extend-expect";

import Registration from "../components/Registration";

jest.mock("axios");
jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
}));

describe("Unit testing for [Registration] component", () => {
  beforeEach(() => {
    axios.post.mockReset();
    useNavigate.mockReset();
    useNavigate.mockReturnValue(jest.fn());
  });

  it("Should renders the form with all fields", () => {
    render(<Registration />);
    
    expect(screen.getByLabelText("Name:")).toBeInTheDocument();
    expect(screen.getByLabelText("Email address:")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Admin status:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("Should update [email] and [password] state when [inputs] [change]", () => {
    render(<Registration />);

    const nameInput = screen.getByLabelText("Name:");
    const emailInput = screen.getByLabelText("Email address:");
    const adminStatus = screen.getByLabelText("Admin status:");
    const passwordInput = screen.getByLabelText("Password");

    fireEvent.change(nameInput, { target: { value: "test" } });
    fireEvent.change(adminStatus, { target: { value: "true" } });
    fireEvent.change(emailInput, { target: { value: "admin@gmail.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });

    expect(nameInput.value).toBe("test");
    expect(adminStatus.value).toBe("true");
    expect(emailInput.value).toBe("admin@gmail.com");
    expect(passwordInput.value).toBe("123456");
  });

});
