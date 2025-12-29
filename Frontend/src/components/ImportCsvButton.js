import React, { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { FaUpload } from "react-icons/fa/index.js";
import Papa from "papaparse";
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import successfulToast from "../services/ToastNotification/successfulToast.js";
import errorToast from "../services/ToastNotification/errorToast.js";
import "./Style.css";

function ImportCsvButton({ setcsvFileExist, setcsvFileInJson }) {
  const [fileData, setFileData] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleFileUpload = (file) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        setFileData(results.data);
        setShowModal(true);
      },
    });
  };

  const handleImportConfirm = () => {
    const jsonData = JSON.stringify(fileData);
    const jsonParseData = JSON.parse(jsonData);

    successfulToast("CSV File Imported successfully!");

    setcsvFileInJson(jsonParseData);
    setcsvFileExist(true);
    setFileData(null);
    setShowModal(false);
  };

  const handleImportCancel = () => {
    setShowModal(false);
  };

  const handleButtonClick = () => {
    const input = document.createElement("input");
    input.type = "file";

    input.onchange = (event) => {
      const file = event.target.files[0];

      if (file.type === "text/csv") {
        handleFileUpload(file);
      } else {
        errorToast("Import failed!");
      }
    };

    input.click();
  };

  return (
    <div className="me-2">
      <Button
        variant="secondary"
        className="list-group-item-secondary border-0 csvButton"
        onClick={handleButtonClick}
      >
        {
          <>
            <FaUpload className="m-1" /> Import
          </>
        }
      </Button>

      <ToastContainer />

      <Modal show={showModal} onHide={handleImportCancel}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Import</Modal.Title>
        </Modal.Header>

        <Modal.Body>Are you sure you want to import this CSV file?</Modal.Body>

        <Modal.Footer>
          <Button variant="primary" onClick={handleImportConfirm}>
            Import
          </Button>

          <Button variant="secondary" onClick={handleImportCancel}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default  ImportCsvButton;
