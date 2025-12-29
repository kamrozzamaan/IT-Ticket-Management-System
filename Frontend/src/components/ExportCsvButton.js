import React, { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import { FaDownload } from "react-icons/fa/index.js";
import { CSVDownload } from "react-csv";
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { apiShowAllTicketsForAdminUrl } from "../backendUrl/AllTickets.js";
import apiGetService from "../services/ApiService/apiGetService.js";
import errorToast from "../services/ToastNotification/errorToast.js";
import successfulToast from "../services/ToastNotification/successfulToast.js";
import Loader from "./Loader.js";
import "./Style.css";

function ExportCsvButton({ employeeId, totalTicket }) {
  const [initiateDownload, setInitiateDownload] = useState(false);
  const [csvRows, setCsvRows] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initiateDownload) {
      successfulToast("Successfully Downloaded")
      setInitiateDownload(false);
    }
  }, [initiateDownload]);

  const handleExportCsvButton = async () => {
    setIsLoading(true);

    const url = apiShowAllTicketsForAdminUrl(employeeId, 1, totalTicket, '');

    try {
      const response = await apiGetService(url);

      const filteredRows = response.data.data.map((row) => {
        const { isExist, ...rest } = row;
        return rest;
      });

      setCsvRows(filteredRows);
      setIsLoading(false);
      setInitiateDownload(true)

    } catch (error) {
      setIsLoading(false);
      errorToast("Download Faild")
    }
  };

  return (
    <div className="d-flex justify-content-end">
      <Button
        variant="secondary"
        className="list-group-item-secondary border-0 csvButton"
        onClick={handleExportCsvButton}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <FaDownload className="m-1" />
            Export
          </>
        )}
      </Button>

      {initiateDownload && <CSVDownload data={csvRows} target="_blank" />}
      
      <ToastContainer></ToastContainer>
    </div>
  );
}

export default ExportCsvButton;
