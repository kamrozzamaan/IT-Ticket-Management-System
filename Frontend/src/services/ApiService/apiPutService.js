import axios from "axios";

import CookieReturn from "../CookieService/CookieReturn.js";

const apiPutService = async (url, data) => {
  const {token} = CookieReturn();

  const headers = {
      Authorization: token,
  };
  
  const response = await axios.put(url, data, { headers });
  return response;
};
  
export default apiPutService;
