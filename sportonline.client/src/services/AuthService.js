import axios from "axios";

// متد Authenticate برای هدایت به صفحه احراز هویت
export const authenticate = async () => {
    try {
        const response = await axios.post(
            `${process.env.REACT_APP_API_URL}/Authenticate/Athorization`
        );
        return response.data;
    } catch (error) {
        console.error("Authentication failed:", error);
        throw error;
    }
};

// متد Index برای دریافت Access Token
export const fetchAccessToken = async (refreshToken) => {
    try {
        const response = await axios.get(
            `${process.env.REACT_APP_API_URL}/Auth/Index?token=${refreshToken}`
        );

        if (response.data.code === 200) {
            return response.data.resultData.result || null;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Failed to fetch access token:", error);
        return null;
    }
};

// متد برای بررسی وجود توکن
export const getAccessToken = () => {
    try {
        const sessionToken = JSON.parse(sessionStorage.getItem('token'));
        const localToken = JSON.parse(localStorage.getItem('token'));

        // اولویت با session storage
        return sessionToken || localToken || null;
    }
    catch (error) {
        console.error("Error parsing tokens:", error)
        return null;
    }
};