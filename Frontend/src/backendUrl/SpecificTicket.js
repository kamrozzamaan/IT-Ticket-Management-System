import { backendDomain } from "./Domain.js";

export const apiSingleTicketUrl = (employeeId,ticketId) => {
    return `${backendDomain}/employees/${employeeId}/tickets/${ticketId}`;
}

