import { backendDomain } from "./Domain.js";

const buildQueryString = (params) => {
    const queryParams = new URLSearchParams();
    
    if (params.page !== null && params.page !== undefined) {
        queryParams.append('page', params.page);
    }
    if (params.limit !== null && params.limit !== undefined) {
        queryParams.append('limit', params.limit);
    }
    if (params.searchQuery !== null && params.searchQuery !== undefined && params.searchQuery.trim() !== '') {
        queryParams.append('search', params.searchQuery);
    }
    
    const queryString = queryParams.toString();
    return queryString ? `?${queryString}` : '';
};

export const apiShowAllTicketsForEmployeeUrl = (employeeId, page, limit, searchQuery) => {
    const queryString = buildQueryString({ page, limit, searchQuery });
    return `${backendDomain}/employees/${employeeId}/tickets${queryString}`;
}

export const apiShowAllTicketsForAdminUrl = (employeeId, page, limit, searchQuery) => {
    const queryString = buildQueryString({ page, limit, searchQuery });
    return `${backendDomain}/admins/${employeeId}/tickets${queryString}`;
}