import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authenticate } from "../src/services/AuthService";

const ProtectedRoute = ({ isAuthenticated, Component }) => {
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();


    useEffect(() => {
        if (!isAuthenticated && !isAuthenticating) {
            setIsAuthenticating(true);
            authenticate()
                .then(url => {
                    window.location.href = url;
                })
                .catch(err => {
                    console.error(err);
                }) // نمایش خطای احتمالی
                .finally(() => setIsAuthenticating(false));
        }

    }, [isAuthenticated, isAuthenticating, navigate, location]);


    if (!isAuthenticated) {
        return null; // اگر احراز هویت نشده، null برگردانده شود. می توانید اینجا یک لودینگ هم نشان دهید.
    }

    return <Component />;
};

export default ProtectedRoute;