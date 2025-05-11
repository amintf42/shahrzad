import React, { useEffect, useState } from "react";
import Layout from "./components/Layout";
import { useNavigate, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Home from "./components/Home";
import GymSingle from "./components/GymSingle";
import LoadingPage from "./components/LoadingPage ";
import PaymentRedirect from "./components/PaymentRedirect";
import {
  authenticate,
  fetchAccessToken,
  getAccessToken,
} from "./services/AuthService";
import ProtectedRoute from "./ProtectedRoute";

const theme = createTheme({
  direction: "rtl",
  typography: {
    fontFamily: "IRANSansXFaNum",
  },
});

function AppSportOnline() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authCheckCompleted, setAuthCheckCompleted] = useState(false); // برای جلوگیری از حلقه بی نهایت

  const handleAuthentication = async () => {
    setLoading(true);
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const refreshToken = urlParams.get("token");
      const currentRoute = location.pathname + location.search;
      localStorage.setItem("currentPage", JSON.stringify(currentRoute));
      if (refreshToken) {
        const result = await fetchAccessToken(refreshToken);

        if (result && result.token && result.userInfo) {
          sessionStorage.clear();

          sessionStorage.setItem("token", JSON.stringify(result.token));
          sessionStorage.setItem("userInfo", JSON.stringify(result.userInfo));
          setIsAuthenticated(true);
          setAuthCheckCompleted(true);
          navigate("/");
        } else {
          await authenticate();
        }
      } else {
        const accessToken = getAccessToken();
        if (accessToken) {
          setIsAuthenticated(true);
          setAuthCheckCompleted(true);
        } else {
          await authenticate();
        }
      }
    } catch (error) {
      console.error("Authentication error", error);
    } finally {
      setLoading(false);
      setAuthCheckCompleted(true);
    }
  };

  useEffect(() => {
    if (!authCheckCompleted) {
      handleAuthentication();
    }
  }, [location, authCheckCompleted]);

  if (loading) {
    return <div> در حال بارگذاری ...</div>;
  }

  return (
    <ThemeProvider theme={theme}>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              //   <ProtectedRoute
              //     isAuthenticated={isAuthenticated}
              //     Component={Home}
              //   />
              <Home />
            }
          />

          <Route
            path="/gym/:id"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                Component={GymSingle}
              />
            }
          />

          <Route
            path="/paymentRedirect"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                Component={PaymentRedirect}
              />
            }
          />
          <Route
            path="/loading"
            element={<LoadingPage setIsAuthenticated={setIsAuthenticated} />}
          />
        </Routes>
      </Layout>
    </ThemeProvider>
  );
}

export default AppSportOnline;
