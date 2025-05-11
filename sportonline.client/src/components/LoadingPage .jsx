import axios from "axios";
import React, { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const LoadingPage = ({ setIsAuthenticated }) => {
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");
    const state = urlParams.get("state");

    const GetTokenFromESB = async () => {
        if (!code || !state) {
            console.error("Missing code or state in URL");
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/Authenticate/GetToken?code=${code}&state=${state}`
            );

            const { token, userInfo } = response?.data?.resultData?.result;

            if (token && userInfo) {
                sessionStorage.clear();
                sessionStorage.setItem("token", JSON.stringify(token));
                sessionStorage.setItem("userInfo", JSON.stringify(userInfo));
                setSuccess(true);
                setIsAuthenticated(true);

                // هدایت به مسیر ذخیره شده یا صفحه اصلی
                const savedRoute = localStorage.getItem("currentPage");
                navigate("/");
            } else {
                console.error("Invalid response structure");
            }
        } catch (error) {
            console.error("Error fetching token:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        GetTokenFromESB();
    }, []);

    return (
        <div className="vh-100 d-flex align-items-center justify-content-center">
            <span className="sr-only ml-6" style={{ marginLeft: "10px" }}>
                {loading ? (
                    <h3>لطفا منتظر بمانید</h3>
                ) : success ? (
                    <h2 style={{ color: "green" }}>
                        خوش آمدید، {JSON.parse(sessionStorage.getItem("userInfo"))?.name}
                    </h2>
                ) : (
                    <h2 style={{ color: "red" }}>مشکلی پیش آمد!</h2>
                )}
            </span>
            {loading && (
                <Spinner animation="border" variant="primary" role="status" />
            )}
        </div>
    );
};

export default LoadingPage;