import { toast, ToastContainer, type ToastOptions } from "react-toastify";

type TypeOptions = Exclude<ToastOptions["type"], "default" | undefined>;

const defaultOptions: ToastOptions = {
  position: "bottom-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  pauseOnFocusLoss: true,
};

export const toastify = (type: TypeOptions, message: string) => {
  toast[type](message, defaultOptions);
};

const CustomToast = () => {
  return <ToastContainer {...defaultOptions} />;
};

export default CustomToast;
