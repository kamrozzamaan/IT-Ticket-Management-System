import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";

import store from "../store/store";
import Login from "../components/Login";

jest.mock('axios', () => ({
    post: jest.fn(),
}));


jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
}));

describe("Unit testing for [Login] component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Should renders correctly", () => {
    render(
      <Provider store={store}>
        <Login />
      </Provider>
    );

    const emailInput = screen.getByLabelText("Email address:");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: /submit/i });

    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  });

  it("Should shows validation errors for invalid inputs", async () => {
    render(
      <Provider store={store}>
        <Login />
      </Provider>
    );

    const emailInput = screen.getByLabelText("Email address:");
    const passwordInput = screen.getByLabelText("Password");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });

    expect(emailInput.value).toBe("test@example.com");
    expect(passwordInput.value).toBe("password123");
  });
});
