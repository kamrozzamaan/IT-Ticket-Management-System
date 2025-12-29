import { SET_EMPLOYEEID,SET_ADMIN } from "../Action/types.js";

const initialState = {
  employeeId: null,
  admin : null,
};

const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_EMPLOYEEID:
      return {
        ...state,
        employeeId : action.payload.data
      }

    case SET_ADMIN:
        return {
          ...state,
          admin: action.payload.data
        }
        
    default:
      return state;
  }
};

export default postReducer;