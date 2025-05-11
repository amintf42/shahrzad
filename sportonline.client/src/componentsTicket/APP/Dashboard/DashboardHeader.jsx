import React from "react";
import moment from "moment-jalaali";
import { FaUser } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";
import { Box, Card, CardContent, Typography, Grid, styled } from "@mui/material";


moment.locale("fa");
moment.loadPersian({ dialect: "persian-modern" });

const DashboardHeader = ({ userInfo, persianDate, athleteReport }) => {

    return (
        <div className="row clearfix mt-4">
            <div className="col-lg-3 col-md-9 mb-3 mb-lg-0">
                <Card sx={{
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: 'none',
                    color: "white", borderRadius: "10px", height: "100%", backgroundColor: "#62b6cb"
                }}>
                    <CardContent sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        height: "100%",
                        p: 2
                    }}>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "auto 1fr",
                                gap: 4,
                                alignItems: "center",
                            }}
                        >
                            <Box sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center"
                            }}>
                                <FaBuilding size={60} sx={{
                                    '@media (max-width: 768px)': {
                                        size: 40
                                    }
                                }} />
                            </Box>
                            <Box>
                                <Typography
                                    variant="h5"
                                    component="h5"
                                    sx={{
                                        fontFamily: '"Vazir", sans-serif',
                                        color: "white",
                                        textAlign: "right",
                                        fontSize: {
                                            xs: '1.2rem',
                                            sm: '1.4rem',
                                            md: '1.5rem',
                                            lg: '1.8rem'
                                        }
                                    }}
                                >
                                    مرکز {userInfo?.locationName ?? 'نامشخص'}
                                </Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </div>

            <div className="col-lg-6 col-md-3">
                <Card sx={{
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: 'none',
                    color: "white", borderRadius: "10px", height: "100%", backgroundColor: "#1b4965"
                }}>
                    <CardContent>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "auto 1fr",
                                gap: 4,
                                alignItems: "center",
                            }}
                        >
                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                <FaUser size={60} sx={{
                                    '@media (max-width: 768px)': {
                                        size: 40
                                    }
                                }} />
                            </Box>
                            <Box>
                                <Typography
                                    variant="h5"
                                    component="h5"
                                    my={1}
                                    sx={{
                                        fontFamily: '"Vazir", sans-serif',
                                        color: "white",
                                        fontSize: {
                                            xs: '1.2rem',
                                            sm: '1.4rem',
                                            md: '1.5rem',
                                            lg: '1.8rem'
                                        }
                                    }}
                                >
                                    کاربر {userInfo?.fullname ?? 'نامشخص'}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    my={1}
                                    sx={{
                                        fontFamily: '"Vazir", sans-serif',
                                        color: "white",
                                        fontSize: {
                                            xs: '0.8rem',
                                            sm: '0.9rem',
                                            md: '1rem',
                                            lg: '1.1rem'
                                        }
                                    }}
                                >
                                    سطح دسترسی : {userInfo?.roles ?? 'نامشخص'}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    my={1}
                                    sx={{
                                        fontFamily: '"Vazir", sans-serif',
                                        color: "white",
                                        fontSize: {
                                            xs: '0.8rem',
                                            sm: '0.9rem',
                                            md: '1rem',
                                            lg: '1.1rem'
                                        }
                                    }}
                                >
                                    {persianDate}
                                </Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </div>

            <div className="col-lg-3 col-md-3">
                <Card sx={{
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: 'none',
                    color: "white", borderRadius: "10px", height: "100%", backgroundColor: "#1b4965"
                }}>
                    <CardContent sx={{
                        p: 2,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        height: "100%"
                    }}>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                height: "100%"
                            }}
                        >
                            <Typography
                                variant="h6"
                                component="h6"
                                my={1}
                                sx={{
                                    fontFamily: '"Vazir", sans-serif',
                                    color: "white",
                                    fontSize: {
                                        xs: '0.9rem',
                                        sm: '1rem',
                                        md: '1.1rem',
                                        lg: '1.2rem'
                                    }
                                }}
                            >
                                تعداد کل هنرجویان: {athleteReport && athleteReport.length > 0 ? athleteReport.find(item => item.id === 1)?.count?.toLocaleString("fa-IR") || 0 : 0}
                            </Typography>
                            <Typography
                                variant="h6"
                                component="h6"
                                my={1}
                                sx={{
                                    fontFamily: '"Vazir", sans-serif',
                                    color: "white",
                                    fontSize: {
                                        xs: '0.9rem',
                                        sm: '1rem',
                                        md: '1.1rem',
                                        lg: '1.2rem'
                                    }
                                }}
                            >
                                ثبت نام‌های جدید: {athleteReport && athleteReport.length > 0 ? athleteReport.find(item => item.id === 2)?.count?.toLocaleString("fa-IR") || 0 : 0}
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </div>

        </div>
    );
};

export default DashboardHeader;