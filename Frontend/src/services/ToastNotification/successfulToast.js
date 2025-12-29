import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const successfulToast = (message) => {
  toast.success(message, {
    position: "bottom-left",
    autoClose: 3000,
    theme: "dark",
  });
};

export default successfulToast;
