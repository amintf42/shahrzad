import React, { useEffect, useState } from "react";
import QRCode from "qrcode.react";
import TicketDetails from "./TicketDetails";
import { useLocation } from "react-router-dom";
import { Grid, Box, CssBaseline, Button } from "@mui/material";
import axios from "axios";

const PaymentRedirect = () => {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const refNum = searchParams.get("RefNum");
    const rrn = searchParams.get("rrn");

    const [data, setData] = useState({});

    const ConfirmReservation = async () => {
        try {
            await axios
                .post(`${process.env.REACT_APP_API_URL}/GetComplex/ConfirmReservation`, {
                    trackingCode: localStorage.getItem("trackingCode"),
                    reserveId: localStorage.getItem("reserveId"),
                    mobile: JSON.parse(sessionStorage.getItem('userInfo'))?.Mobile,
                })
                .then((res) => {
                    if (res.data.code === 200) {
                        getTicketById(res.data.resultData.result);
                    }
                    console.log(res?.data);
                });
        } catch (error) { }
    };

    const verify = async () => {
        const amountAfterDiscount = searchParams.get("amount");
        const rrn = searchParams.get("rrn");
        const stan = searchParams.get("stan");
        const date = searchParams.get("transactionDate");
        const sessionId = searchParams.get("sessionId");

        try {
            await axios
                .post(`${process.env.REACT_APP_API_URL}/Payment/Verify`, {
                    amountAfterDiscount: parseInt(amountAfterDiscount),
                    rrn: rrn,
                    stan: stan,
                    date: date,
                    mobile: JSON.parse(sessionStorage.getItem('userInfo'))?.Mobile,
                    complexId: localStorage.getItem("complexId"),
                    sessionId: sessionId,
                }, {
                    headers: {
                        access_token: JSON.parse(sessionStorage.getItem('token'))?.access_token
                    },
                })
                .then((res) => {
                    if (res.data.code === 200) {
                        ConfirmReservation();
                    }
                    console.log(res);
                });
        } catch (error) { }
    };

    const verifyCentral = async () => {
        const amount = searchParams.get("Amount");
        const invoiceDate = searchParams.get("InvoiceDate");
        const entityId = searchParams.get("EntityId");
        const terminalId = searchParams.get("TerminalId");
        const bankCode = searchParams.get("BankCode");
        const paymentId = searchParams.get("PaymentId");
        try {
            await axios
                .post(`${process.env.REACT_APP_API_URL}/Payment/VerifyCentral`, {
                    refNum: refNum,
                    amount: amount,
                    invoiceDate: invoiceDate,
                    entityId: entityId,
                    terminalId: terminalId,
                    bankCode: bankCode,
                    paymentId: paymentId,
                    mobile: JSON.parse(sessionStorage.getItem('userInfo'))?.Mobile,
                    complexId: localStorage.getItem("complexId"),
                })
                .then((res) => {
                    if (res.data.code === 200) {
                        ConfirmReservation();
                    }
                    console.log(res);
                });
        } catch (error) { }
    };

    const getTicketById = (ticketId) => {
        try {
            axios
                .get(
                    `${process.env.REACT_APP_API_URL
                    }/GetComplex/getTicketById?ticketId=${ticketId}&mobileNumber=${JSON.parse(sessionStorage.getItem('userInfo'))?.Mobile}`,
                    {
                        headers: {
                            Authorization: JSON.parse(localStorage.getItem("token")),
                        },
                    }
                )
                .then((res) => {
                    setData(res.data.resultData.result.result);
                    console.log(res.data.resultData.result.result);
                });
        } catch (error) { }
    };

    useEffect(() => {
        if (refNum != null) {
            verifyCentral();
        }
        if (rrn != null) {
            verify();
        }
    }, []);

    return (
        <>
            <React.Fragment>
                <CssBaseline />
                <Box
                    sx={{
                        bgcolor: "#f5f9fd",
                        minHeight: "100vh",
                        padding: "3%",
                        fontFamily: "IRANSansXFaNum",
                        width: "100vw",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <div
                        style={{
                            width: "600px",
                            background: "#fff",
                            borderRadius: "10px",
                            boxShadow: "0px 3px 8px rgba(0, 0, 0, 0.1)",
                            padding: "3% ",
                        }}
                    >
                        {refNum !== "" ? (
                            <>

                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <img src="/images/tick.png" style={{ width: "80px" }} />
                                </div>
                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <h4 style={{ fontWeight: "400", marginTop: "20px" }}>
                                        پرداخت موفقیت‌آمیز بود
                                    </h4>
                                </div>
                                <Grid
                                    id="ticketDetails"
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        color: "#fff",
                                    }}
                                    item
                                    xs={12}
                                    sm={10}
                                >
                                    <TicketDetails data={data} />
                                </Grid>

                            </>
                        ) : (
                            <>
                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <img src="/images/x.jpg" style={{ width: "80px" }} />
                                </div>
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        marginTop: "15px",
                                    }}
                                >
                                    <h4>پرداخت با مشکل مواجه شد.</h4>
                                </div>
                                <p
                                    style={{
                                        marginTop: "20px",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        textAlign: "center",
                                    }}
                                >
                                    مشکلی در پرداخت شما به وجود آمد. لطفا مجدد تلاش کنید.
                                </p>
                            </>
                        )}
                    </div>
                </Box>
            </React.Fragment>
        </>
    );
};

export default PaymentRedirect;
