import axios from "axios";

import CookieReturn from "../CookieService/CookieReturn.js";

const apiGetService = async (url) => {
  const {token} = CookieReturn();

  const headers = {
      Authorization: token,
  };
  
  const response = await axios.get(url, { headers });
  return response;
};
  
export default apiGetService;
