import configData from "../../../config.json";
export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUrl = (url) => {
  return configData.API_URL + "/" + url;
};
export const logout = () => {
  localStorage.clear();
};
