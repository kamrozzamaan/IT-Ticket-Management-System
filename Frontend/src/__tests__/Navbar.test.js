import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import "@testing-library/jest-dom";

import MyNavbar from "../layout/navbar";
import { setAdmin } from "../services/Action/action";
import store from "../store/store";

describe("Unit testing for [Navbar] component", () => {
  
  beforeEach(() => {
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    console.error.mockRestore();
  });
  it("Should renders Navbar Brand with text 'Ticket Issues'", () => {
    render(
      <Provider store={store}>
        <MyNavbar />
      </Provider>
    );
    expect(screen.getByText("Ticket Issues")).toBeInTheDocument();
  });

  it("Does not render Admin link when admin is not true", () => {
    store.dispatch(setAdmin("false"));
    render(
      <Provider store={store}>
        <MyNavbar />
      </Provider>
    );
    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
  });
});
