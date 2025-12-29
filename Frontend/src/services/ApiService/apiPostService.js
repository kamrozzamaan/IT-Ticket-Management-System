import axios from "axios";

import CookieReturn from "../CookieService/CookieReturn.js";

const apiPostService = async (url, data) => {
  const {token} = CookieReturn();

  const headers = {
      'Content-Type': 'multipart/form-data',
      Authorization: token,
  };
  
  const response = await axios.post(url, data, { headers });
  return response;
};
  
export default apiPostService;
