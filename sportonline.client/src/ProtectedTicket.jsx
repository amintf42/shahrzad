import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { checkAuthenticated } from "./componentsTicket/Authentication/authService";
import { Spinner } from "react-bootstrap";

const ProtectedTicket = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      const result = await checkAuthenticated();
      setIsAuthenticated(result);
      setIsLoading(false);
    };

    localStorage.setItem("redirectUrl", window.location.pathname);
    verifyAuth();
  }, []);

  if (isLoading) {
    return (
      <Spinner
        as="span"
        size="sm"
        role="status"
        animation="border"
        aria-hidden="true"
      />
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedTicket;
