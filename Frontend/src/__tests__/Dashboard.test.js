import { render, screen} from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";

import Dashboard from "../components/Dashbaord";

jest.mock("react-router-dom", () => ({
  useLocation: jest.fn().mockReturnValue({ pathname: "/admin" }),
}));

jest.mock("react-redux", () => ({
  useSelector: jest.fn().mockReturnValue(1),
}));

jest.mock("../services/ApiService/apiGetService", () => ({
  apiGetService: jest.fn().mockResolvedValue({
    data: { count: 2, data: [{ ticketId: 1 }, { ticketId: 2 }] },
  }),
  apiPutService: jest.fn().mockResolvedValue({}),
}));

describe("Unit testing for [Dashboard] component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Should renders Dashboard component", async () => {
    render(<Dashboard />);

    expect(screen.getByText("TICKET MANAGEMENT PAGE")).toBeInTheDocument();
  });
});
