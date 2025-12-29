import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const errorToast = (message) => {
  toast.error(message, {
    position: "bottom-left",
    autoClose: 3000,
    theme: "light",
  });
};

export default errorToast;
