import configData from "../../../server.json";
import { toast } from "react-toastify";
export type serverResponse = {
  type: number;
  code: number;
  caption: string;
  message: string;
};
export const getUrl = function (url: string) {
  return configData.SERVER + "/" + url;
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const showMessage = (type: number, message: string) => {
  if (type == 2) {
    toast.error(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,

      style: { fontFamily: "vazir" },
    });
  } else if (type == 0) {
    toast.success(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,

      style: { fontFamily: "vazir" },
    });
  } else {
    toast.warning(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,

      pauseOnHover: true,
      draggable: true,
      progress: undefined,

      style: { fontFamily: "vazir" },
    });
  }
};
