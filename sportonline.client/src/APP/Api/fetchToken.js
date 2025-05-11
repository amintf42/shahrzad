import axios from "axios";

const fetchToken = async () => {
  try {
    const response = await axios.get(`${process.env.REACT_APP_API_URL}/Authenticate/ApiAthorization`);
    const token = response.data.token;
    localStorage.setItem("apiToken", JSON.stringify(token));
    return token;
  } catch (error) {
    return null;
  }
};

export default fetchToken;
