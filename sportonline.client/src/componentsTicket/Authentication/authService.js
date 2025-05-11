import axios from "axios";
import { getToken, showMessage, getUrl } from "../APP/service/utilitys";
import { useNavigate } from "react-router-dom";

export const Athorization = () => {
  axios
    .post(`SaleAuthenticate/TehranAthorization`)
    .then((response) => {
      if (response.status === 200) {
        window.location.href = response.data;
      }
    })
    .catch((error) => {
      console.error("Authentication error:", error);
      showMessage(2, "ورود با شکست مواجه شد.");
    });
};

export const checkAuthenticated = async () => {
  const token = getToken();

  if (!token) return false;

  try {
    const response = await axios.get(getUrl("SaleAuthenticate/CheckToken"), {
      headers: { Authorization: token },
    });
    return response.data === true;
  } catch (error) {
    console.error("Authentication error:", error);
    return false;
  }
};

export const logOut = async () => {
  try {
    axios
      .post(getUrl("SaleAuthenticate/LogOut"), {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        if (response.status === 200) {
          localStorage.clear();
          window.location.href = response.data;
        }
      })
      .catch((error) => {
        console.error("LogOut error:", error);
        showMessage(2, "خروج با شکست مواجه شد.");
      });
  } catch (error) {
    console.error("LogOut error:", error);
  }
};
