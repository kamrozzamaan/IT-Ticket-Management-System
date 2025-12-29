import { Navbar, Container, Nav, NavDropdown } from "react-bootstrap";
import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

import CookieRemove from "../services/CookieService/CookieRemove.js";
import CookieReturn from "../services/CookieService/CookieReturn.js";

import {
  LOGIN_PATH,
  EMPLOYEE_TICKETS_PATH,
  EMPLOYEE_ISSUE_PATH,
  ADMIN_TICKETS_PATH,
  REGISTER_PATH,
  DEFAULT,
} from "../routes/Paths.js";
import { setEmployeeId, setAdmin } from "../services/Action/action.js";

function MyNavbar() {
  const employeeId = useSelector(state => state.postReducer.employeeId);
  const admin = useSelector(state => state.postReducer.admin);
  const dispatch = useDispatch();

  useEffect(() => {
    //const emoployeeId = localStorage.getItem('employeeId');
    const { employeeId, admin } = CookieReturn();
    dispatch(setEmployeeId(employeeId));
    dispatch(setAdmin(admin));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleLogout() {
    CookieRemove();
    return <Navigate to={LOGIN_PATH} />;
  }

  return (
    <Navbar
      expand="lg"
      className="container navbar-expand-lg navbar-light bg-secondary"
    >
      <Container>
        <Navbar.Brand href={DEFAULT}>
          <h3>Ticket Issues</h3>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {employeeId && (
              <>
                <NavDropdown title="Employee" id="basic-nav-dropdown">
                  <NavDropdown.Item as={Link} to={EMPLOYEE_TICKETS_PATH}>
                    My Tickets
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to={EMPLOYEE_ISSUE_PATH}>
                    Create Ticket
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            )}
            {employeeId ? (
              <>
                {admin === "true" ? (
                  <Nav.Link as={Link} to={ADMIN_TICKETS_PATH}>
                    Admin
                  </Nav.Link>
                ) : null}
                <Nav.Link href={LOGIN_PATH} onClick={handleLogout}>
                  Logout
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link href={REGISTER_PATH}>SignUp</Nav.Link>
                <Nav.Link href={LOGIN_PATH}>SignIn</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
