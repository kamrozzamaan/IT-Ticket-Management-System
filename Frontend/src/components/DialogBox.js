import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";

import { apiSingleTicketUrl } from "../backendUrl/SpecificTicket.js";
import apiGetService from "../services/ApiService/apiGetService.js";
import "./Style.css"

const Dialog = ({ selectedTicket, setSelectedTicket, employeeId }) => {
  const [imageData, setImageData] = useState(null);

  useEffect(() => {
    const fetchImage = async () => {
      if (selectedTicket && selectedTicket.imageName) {
        try {
          const url = apiSingleTicketUrl(employeeId,selectedTicket.ticketId)
          const response = await apiGetService(url);

          if (response.status === 200) {
            const data = response.data.data.baseString;
            setImageData(data);
          } else {
            throw new Error("No image available");
          }
        } catch (error) {
          console.error(error);
        }
      } else {
        setImageData(null);
      }
    };
  
    fetchImage();
  }, [selectedTicket, employeeId]);

  return (
    <Modal
      show={selectedTicket !== null}
      onHide={() => setSelectedTicket(null)}
    >
      <Modal.Header closeButton>
        <Modal.Title>{selectedTicket?.ticketTitle}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{selectedTicket?.ticketDescription}</p>
        {imageData ? (
          <img
            src={`data:image/jpeg;base64,${imageData}`}
            alt="Screen Shot"
          />
        ) : (
          <p>No image available</p>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default Dialog;
