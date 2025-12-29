import { DropdownButton, Dropdown } from "react-bootstrap";

import ColumnValue from "./ColumnValue.js";

const DashboardBody = ({index, ticket, setSelectedTicket, checkAdmin, handleStatusChange, checkCsv}) => {
  const isEven = index % 2 === 0;

  const rowClasses = `row p-2 row-scroll ${
    isEven ? "list-group-item-light" : "list-group-item-secondary"
  }`;

  const { ticketId, priority, status } = ticket;

  const handleStatusChangeWithParams = (newStatus) => {
    handleStatusChange(newStatus, ticketId, priority);
  };

  const STATUS_OPTIONS = ["Open", "Closed", "In Progress"];
  const DROPDOWN_STYLE = { backgroundColor: "transparent", border: "none" };

  const statusDropdown = checkAdmin && !checkCsv ? (
    <DropdownButton
      title={status}
      variant="none"
      style={DROPDOWN_STYLE}
    >
      {STATUS_OPTIONS.map((option) => (
        <Dropdown.Item
          key={option}
          onClick={() => handleStatusChangeWithParams(option)}
        >
          {option}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  ) : null;
    
  return (
    <div key={index}>
      <div className={rowClasses}>
        <ColumnValue value={ticket.employeeId} />

        <ColumnValue
          value={
            <span style={{ cursor: "pointer" }} onClick={() => setSelectedTicket(ticket)}>
              {ticket.ticketTitle}
            </span>
          }
        />

        <ColumnValue value={<span className="p-2">{priority}</span>} />
        
        <ColumnValue value={statusDropdown || <span className="p-2">{status}</span>} />
      </div>
    </div>
  );
};

export default DashboardBody;