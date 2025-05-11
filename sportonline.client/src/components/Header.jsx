import axios from "axios";
import { useLocation } from "react-router-dom";
import React, { useState, useRef, useEffect } from "react";
import { AppBar, Toolbar, Button, Box, Menu, MenuItem, ListItemIcon, ListItemText, } from "@mui/material";

const Header = () => {
    //const isShahrzaad = JSON.parse(sessionStorage.getItem('token'))?.isShahrzad;

    const [reRender, setReRender] = useState(false);
    const location = useLocation();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [balanceAmount, setBalanceAmount] = useState(0);
    const [isShahrzaad, setIsShahrzaad] = useState(false);

    useEffect(() => {
        const token = JSON.parse(sessionStorage.getItem('token'));
        setIsShahrzaad(token?.isShahrzad || false);
    }, []);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const authenticate = async () => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/Authenticate/Athorization`
            );
            window.open(response.data, "_blank");
            const currentRoute = location.pathname;
            localStorage.setItem("currentPage", JSON.stringify(currentRoute));
        } catch (error) {
            console.error("Error during authentication:", error);
        }
    };

    const balance = async () => {
        const token = JSON.parse(sessionStorage.getItem('token'));
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_URL}/Payment/Balance`, {
                headers: {
                    access_token: token?.access_token
                },
            }
            );
            //تمایش خطا
            if (response?.data?.code === 200) {
                setBalanceAmount(response?.data?.resultData?.balance);
            }
            console.log(response);
        } catch (error) {
            console.error("Error during get balance:", error);
        }
    };

    const logOut = async () => {
        try {
            await axios.post(
                `${process.env.REACT_APP_API_URL}/Authenticate/LogOut`
            );
            localStorage.clear();
            sessionStorage.removeItem("userInfo");
            sessionStorage.removeItem("token");
            setTimeout(() => {
                setReRender(true);
            }, 300);
            handleMenuClose()
        } catch (error) {
            console.error("Error during logout:", error);
        }
    };

    useEffect(() => {
        let isMounted = true; // کنترل جلوگیری از فراخوانی اضافی
        if (isShahrzaad) {
            balance();
        }

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible" && isShahrzaad) {
                balance();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            isMounted = false; // جلوگیری از بروزرسانی وضعیت در صورت unmount
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [isShahrzaad]);


    return (

        <AppBar
            position="fixed"
            sx={{
                backgroundColor: "white",
                color: "black",
                p: 0.5,
                mb: 2,
                transition: 'background-color 0.3s ease'
            }}
            elevation={0}
        >
            <Toolbar sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                <Box sx={{ mr: 'auto' }}>
                    <Button
                        onClick={(event) => {
                            if (JSON.parse(sessionStorage.getItem('token'))?.access_token) {
                                handleMenuOpen(event)
                            } else {
                                authenticate();
                            }
                        }}

                        sx={{
                            py: 1,
                            px: 3,
                            border: "1px solid rgb(239, 239, 239)",
                            borderRadius: "0.5rem",
                        }}
                        variant="outlined"
                        color="dark"
                        startIcon={
                            isShahrzaad ? (
                                <img
                                    src="https://web.shahrzaad.city/assets/wallet-black-1e85dfeb.svg"
                                    alt="Wallet Icon"
                                    style={{ width: "20px", height: "20px", marginLeft: "14px" }}
                                />
                            ) : (
                                <img
                                    src="https://web.shahrzaad.city/assets/profile-filled-black-6737e542.svg"
                                    alt="Wallet Icon"
                                    style={{ width: "17px", height: "20px", marginLeft: "10px" }}
                                />)
                        }
                    >
                        {JSON.parse(sessionStorage.getItem('token'))?.access_token ?
                            (isShahrzaad ?
                                (
                                    <>
                                        {`کیف پول: `}
                                        &nbsp;
                                        <span style={{ fontWeight: "700", display: "inline-block", fontFamily: "IRANSansXFaNum" }}>
                                            {balanceAmount?.toLocaleString()}
                                        </span>
                                        &nbsp;
                                        <span style={{  fontFamily: "IRANSansXFaNum" }}>ریال</span>
                                    </>
                                ) : (<> <span>{JSON.parse(sessionStorage.getItem("userInfo"))?.DisplayName}</span> </>)) :
                            (
                                <><span style={{ fontFamily: "IRANSansXFaNum" }}>ورود /عضویت شهروندان</span> </>
                            )}
                    </Button>

                    {JSON.parse(sessionStorage.getItem("token"))?.access_token ? (
                        <Menu
                            id="basic-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleMenuClose}
                            MenuListProps={{
                                "aria-labelledby": "basic-button",
                            }}
                            PaperProps={{
                                style: {
                                    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
                                },
                            }}
                        >
                            {isShahrzaad && (
                                <MenuItem
                                    onClick={() => {
                                        window.location.href = "https://web.shahrzaad.city/profile";
                                    }}
                                    sx={{
                                        color: "dark",
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            color: "dark",
                                        }}
                                    >
                                        <img
                                            src="https://web.shahrzaad.city/assets/profile-filled-black-6737e542.svg"
                                            alt="Wallet Icon"
                                            style={{ width: "17px", height: "20px", marginLeft: "10px" }}
                                        />
                                    </ListItemIcon>
                                    <ListItemText>
                                        {` ${JSON.parse(sessionStorage.getItem("userInfo"))?.DisplayName} `}
                                    </ListItemText>
                                    <ListItemIcon
                                        sx={{
                                            color: "dark",
                                        }}
                                    >
                                        <img
                                            src="https://web.shahrzaad.city/assets/arrow-left-black-8c3231af.svg"
                                            alt="arrow Icon"
                                            style={{ width: "17px", height: "20px", marginRight: "25px" }}
                                        />
                                    </ListItemIcon>
                                </MenuItem>)}
                            <MenuItem
                                onClick={logOut}
                                sx={{
                                    color: "#d9151c",
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        color: "#d9151c",
                                    }}
                                >
                                    <img
                                        src="https://web.shahrzaad.city/assets/exit-red-2470122d.svg"
                                        alt="Wallet Icon"
                                        style={{ width: "18px", height: "28px", marginLeft: "14px" }}
                                    />
                                </ListItemIcon>
                                <ListItemText>خروج</ListItemText>
                            </MenuItem>
                        </Menu>) : (<></>)}

                </Box>
            </Toolbar>
        </AppBar >

    );
};

export default Header;