import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Row, Col } from "react-bootstrap";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import DashboardBody from "./DashboardBody.js";
import DashboardHeader from "./DashboardHeader.js";
import Dialog from "./DialogBox.js";
import { apiSingleTicketUrl } from "../backendUrl/SpecificTicket.js";
import {
  apiShowAllTicketsForEmployeeUrl,
  apiShowAllTicketsForAdminUrl,
} from "../backendUrl/AllTickets.js";
import apiGetService from "../services/ApiService/apiGetService.js";
import apiPutService from "../services/ApiService/apiPutService.js";
import { ADMIN_DOMAIN } from "../backendUrl/Domain.js";
import CustomPagination from "./CustomPagination.js";
import ExportCsvButton from "./ExportCsvButton.js";
import ImportCsvButton from "./ImportCsvButton.js";
import SearchingTicket from "./SearchingTicket.js";
import "./Style.css";
import successfulToast from "../services/ToastNotification/successfulToast.js";
import searchValidationSchema from "../schema/SearchValidationSchema.js";

const Dashboard = () => {
  const [tickets, setTickets] = useState();
  const [filter, setFilter] = useState("All");
  const [empIdSortOrder, setEmpIdSortOrder] = useState(null);
  const [prioritySortOrder, setPrioritySortOrder] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [page, setPage] = useState(1);
  const [totalTicket, setTotalTicket] = useState(1);
  const [limit, setLimit] = useState(10);
  const [csvFileExist, setcsvFileExist] = useState(false);
  const [csvFileInJson, setcsvFileInJson] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchErrorMessage, setSearchErrorMessage] = useState("");

  const location = useLocation();
  const checkAdmin = location.pathname.startsWith(ADMIN_DOMAIN);
  const employeeId = useSelector((state) => state.postReducer.employeeId);

  const priorityOrder = { HIGH: 1, MEDIUM: 2, LOW: 3 };
  const reversePriorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };

  const sortedTickets =
    tickets &&
    tickets
      .filter((ticket) => filter === "All" || ticket.status === filter)
      .sort((a, b) => {
        if (prioritySortOrder === "asc") {
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        } else if (prioritySortOrder === "desc") {
          return (
            reversePriorityOrder[a.priority] - reversePriorityOrder[b.priority]
          );
        } else if (empIdSortOrder === "emp_id_asc") {
          return b.employeeId.toString().localeCompare(a.employeeId.toString());
        } else if (empIdSortOrder === "emp_id_desc") {
          return a.employeeId.toString().localeCompare(b.employeeId.toString());
        } else {
          return 0;
        }
      });

  const handleEmpIdSort = () => {
    if (empIdSortOrder == null || empIdSortOrder === "emp_id_asc") {
      setEmpIdSortOrder("emp_id_desc");
    } else {
      setEmpIdSortOrder("emp_id_asc");
      setPrioritySortOrder(null);
    }
  };

  const handlePrioritySort = () => {
    if (prioritySortOrder == null || prioritySortOrder === "asc") {
      setPrioritySortOrder("desc");
    } else {
      setPrioritySortOrder("asc");
      setEmpIdSortOrder(null);
    }
  };

  const handleFilter = (status) => {
    setFilter(status);
  };

  const handleStatusChange = async (newStatus, ticketId, priority) => {
    const url = apiSingleTicketUrl(employeeId, ticketId);

    try {
      await apiPutService(url, { status: newStatus, priority: priority });

      setTickets((prevTickets) => {
        const index = prevTickets.findIndex(
          (ticket) => ticket.ticketId === ticketId
        );
        if (index !== -1) {
          const updatedTicket = { ...prevTickets[index], status: newStatus };

          successfulToast("Ticket updated Succesfully");

          return [
            ...prevTickets.slice(0, index),
            updatedTicket,
            ...prevTickets.slice(index + 1),
          ];
        } else {
          return prevTickets;
        }
      });
    } catch (error) {}
  };

  const searchValidationCheck = async () => {
    const searchQueryObj = {
      title: searchQuery
    };
  
    try {
      await searchValidationSchema.validate(searchQueryObj, { abortEarly: false });
      setSearchErrorMessage(null);
    } catch (error) {
      const errorMessage = error.inner.find((e) => e.path === 'title').message;
      setSearchErrorMessage(errorMessage);
      return;
    }
  };

  useEffect(() => {
    const fetchTickets = async () => {
      const currentPage = page === 0 ? 1 : page;

      searchValidationCheck();

      const apiMethod = checkAdmin
          ? apiShowAllTicketsForAdminUrl
          : apiShowAllTicketsForEmployeeUrl
      
      const url =  apiMethod(
            employeeId,
            currentPage,
            limit,
            searchQuery
          );

      try {
        let response;

        if (csvFileInJson != null && csvFileExist) {
          setTotalTicket(csvFileInJson.length);
          setTickets(csvFileInJson);
          setcsvFileExist(false);
        } else {
          setcsvFileInJson(null);
          response = await apiGetService(url);
          setTotalTicket(response.data.count);
          setTickets(response.data.data);
        }
      } catch (error) {
        alert(error.message);
      }
    };

    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employeeId, checkAdmin, page, limit, csvFileInJson, searchQuery]);

  return (
    <div className="container">
      {checkAdmin ? (
        <>
          <h4 className="text-center my-3">TICKET MANAGEMENT PAGE</h4>
          <Row className="align-items-center">
            <Col
              md={4}
              className="d-flex justify-content-end order-md-2 mb-3 mb-md-0"
            >
              <ImportCsvButton
                setcsvFileInJson={setcsvFileInJson}
                setcsvFileExist={setcsvFileExist}
              />
              <ExportCsvButton
                totalTicket={totalTicket}
                employeeId={employeeId}
              />
            </Col>

            <Col md={8} className="order-md-1">
              <SearchingTicket
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                errorMsg={searchErrorMessage}
              />
            </Col>
          </Row>
        </>
      ) : (
        <>
          <h4 className="text-center my-3">TICKETS</h4>
          <SearchingTicket
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            errorMsg={searchErrorMessage}
          />
        </>
      )}

      <div className="container-scroll mt-3">
        <DashboardHeader
          handleEmpIdSort={handleEmpIdSort}
          checkAdmin={checkAdmin}
          empIdSortOrder={empIdSortOrder}
          handlePrioritySort={handlePrioritySort}
          prioritySortOrder={prioritySortOrder}
          handleFilter={handleFilter}
          filter={filter}
        />

        {selectedTicket !== null && (
          <Dialog
            selectedTicket={selectedTicket}
            setSelectedTicket={setSelectedTicket}
            employeeId={employeeId}
          />
        )}

        {sortedTickets &&
          sortedTickets.map((ticket, index) => (
            <DashboardBody
              key={ticket.ticketId}
              index={index}
              ticket={ticket}
              setSelectedTicket={setSelectedTicket}
              checkAdmin={checkAdmin}
              checkCsv={csvFileInJson != null}
              handleStatusChange={handleStatusChange}
            />
          ))}
      </div>

      {csvFileInJson === null && (
        <>
          <CustomPagination
            page={page}
            setPage={setPage}
            total={totalTicket}
            limit={limit}
            setLimit={setLimit}
          />
        </>
      )}

      <ToastContainer />
    </div>
  );
};

export default Dashboard;
