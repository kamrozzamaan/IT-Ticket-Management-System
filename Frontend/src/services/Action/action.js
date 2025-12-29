import { SET_ADMIN, SET_EMPLOYEEID } from "./types.js"

export const setEmployeeId = (id) => {
    return {
        type: SET_EMPLOYEEID,
        payload: {
            data: id,
        }
    }
}

export const setAdmin = (role) => {
    return {
        type: SET_ADMIN,
        payload: {
            data: role,
        }
    }
}  

export default setEmployeeId;