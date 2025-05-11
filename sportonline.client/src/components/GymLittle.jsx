import React from "react";
import { Grid, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./GymLittle.css";

export default function GymLittle({ title, address, id, type }) {
    const navigate = useNavigate();
    const truncatedAddress = address?.length > 0 ? (address?.length > 55 ? `${address.slice(0, 55)}...` : address) : "...";

    const convertNumbersToPersian = (text) => {
        if (!text) return text;
        const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
        return text.replace(/\d/g, (digit) => persianDigits[digit]);
    };

    return (
        <Grid
            container
            spacing={2}
            alignItems="center"
            className="gym-little-container" 
        >
            <Grid item xs={3} className="gym-image-container">
                <Box
                    className="gym-image" 
                    style={{
                        backgroundImage:
                            type === "آبی"
                                ? "url('/images/water.jpg')"
                                : type === "غیر آبی"
                                    ? "url('/images/complex.jpg')"
                                    : "url('/images/both.jpg')",
                    }}
                />
            </Grid>
            <Grid item xs={6} className="gym-details">
                <div className="gym-title">{convertNumbersToPersian(title)}</div>
                <p className="gym-address">{convertNumbersToPersian(truncatedAddress) }</p>
            </Grid>
            <Grid item xs={3} className="gym-button-container">
                <Button
                    onClick={() => navigate(`/gym/${id}`)}
                    variant="contained"
                    className="gym-button"
                >
                    مشاهده
                </Button>
            </Grid>
        </Grid>
    );
}