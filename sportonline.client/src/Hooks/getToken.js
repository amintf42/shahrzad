import axios from "axios";

export const getToken = () => {
  axios.get("Authenticate/ApiAthorization").then((response) => {
    localStorage.setItem("token", JSON.stringify(response.data.token));
  });
};
