import axios from "axios";
export const setToken = () => {
  const data = axios.get("Authenticate/ApiAthorization").then((response) => {
    localStorage.setItem("token", JSON.stringify(response.data));
    return response.data;
  });

  return data;
};
