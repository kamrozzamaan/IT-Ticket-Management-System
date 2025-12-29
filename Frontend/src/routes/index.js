import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from 'react-redux';

import TicketCreationPage from "../components/CreateTicket.js";
import Navbar from "../layout/Navbar.js";
import Registration from "../components/Registration.js";
import Login from "../components/Login.js";
import Dashboard from "../components/Dashbaord.js";
import PageError from "../components/PageError.js";
import { DEFAULT, EMPLOYEE_ISSUE_PATH, EMPLOYEE_TICKETS_PATH, ADMIN_TICKETS_PATH, LOGIN_PATH, REGISTER_PATH, PAGE_ERROR_PATH } from './Paths.js';

function Index() {
  const employeeId = useSelector(state => state.postReducer.employeeId);
  const isAdmin = useSelector(state => state.postReducer.admin);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path={DEFAULT} />
        {employeeId ? 
          <>
            <Route path={EMPLOYEE_ISSUE_PATH} element={<TicketCreationPage />} />
            <Route path={EMPLOYEE_TICKETS_PATH} element={<Dashboard />} />
            {isAdmin === "true" ? (
              <Route path={ADMIN_TICKETS_PATH} element={<Dashboard />} />
            ) : (
              <Route path={ADMIN_TICKETS_PATH} element={<PageError />} />
            )}
          </>
         : 
          ''
        }
        <Route path={LOGIN_PATH} element={<Login />} />
        <Route path={REGISTER_PATH} element={<Registration />} />
        <Route path={PAGE_ERROR_PATH} element={<PageError />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Index;
