import React, { useEffect } from "react";
import { Grid, Typography, Box, Button } from "@mui/material";
import { QRCodeSVG } from "qrcode.react";
import moment from "moment-jalaali";
import "./Style.css";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

moment.locale("fa");
moment.loadPersian({ dialect: "persian-modern" });

const TicketDetails = ({ data }) => {
    useEffect(() => {
    }, []);

    const containerStyle = {
        padding: "2%",
        fontSize: "1.3em",
        color: "black",
        marginTop: "0px",
    };

    const headerImageStyle = {
        width: "100px"
    };

    const headerTextStyle = {
        fontFamily: "IRANSansXFaNum",
        fontWeight: "400",
        fontSize: "18px",
    };
    const headerCenterStyle = {
        textAlign: "center",
        margin: "auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    };

    const titleStyle = {
        fontFamily: "IRANSansXFaNum",
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center",
    };

    const gridItemLeftStyle = { textAlign: "left", padding: "12px" };
    const gridItemRightStyle = { textAlign: "right", padding: "12px" };
    const gridTextStyle = { fontFamily: "IRANSansXFaNum" };
    const qrCodeStyle = { width: "100%", margin: "15px 0", textAlign: "center" };
    const boxRightStyle = { textAlign: "right", marginTop: "16px" };
    const typographyStyle = { fontFamily: "IRANSansXFaNum", fontSize: "14px" };
    const boxLeftStyle = { textAlign: "left", marginTop: "8px" };

    const downloadPdf = () => {
        const input = document.querySelector(".ticket-details-container");
        html2canvas(input, {
            useCORS: true, 
            scale: 2,
        })
            .then((canvas) => {
                const imgData = canvas.toDataURL("image/png");
                const pdf = new jsPDF("p", "mm", "a4");
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const imgWidth = canvas.width;
                const imgHeight = canvas.height;

                const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
                const newWidth = imgWidth * ratio;
                const newHeight = imgHeight * ratio;
                const x = (pdfWidth - newWidth) / 2;
                const y = (pdfHeight - newHeight) / 2;

                pdf.addImage(imgData, "PNG", x, y, newWidth, newHeight);
                pdf.save(`ticket-${data?.ticketId}.pdf`);
            });
    };

    return (
        <div>
            <Button variant="contained" onClick={downloadPdf} style={{ margin: '20px' }}>
                دانلود بلیت 
            </Button>
            <div className="print-container">
                <div className="ticket-details-container" style={containerStyle}>
                    <Grid container>
                        <Grid item xs={4} style={{ textAlign: "left" }}>
                            <img
                                src={require("../assets/logo/logo.png")}
                                alt="Responsive"
                                style={headerImageStyle}
                            />
                        </Grid>
                        <Grid
                            item
                            xs={8}
                            style={headerCenterStyle}
                        >
                            <Typography
                                style={headerTextStyle}
                            >
                                سازمان ورزش شهرداری تهران
                            </Typography>
                        </Grid>
                        <Grid item xs={4} style={{ textAlign: "left" }}>

                        </Grid>
                        <Box>
                            <Typography style={titleStyle} variant="h6">
                                {data?.complexTitle}
                            </Typography>
                        </Box>
                    </Grid>

                    {[
                        { label: "رشته", value: data?.fieldTitle ? data?.fieldTitle + " تفریحی" : null },
                        {
                            label: "تاریخ",
                            value: data?.startTime
                                ? moment(data?.startTime).format(
                                    "dddd jDD jMMMM jYYYY"
                                )
                                : null,
                        },
                        {
                            label: "سانس",
                            value: data?.finishTime
                                ? moment(data?.finishTime).format("HH:mm") + " - " + moment(data?.startTime).format("HH:mm")
                                : null,
                        },
                        { label: "تعداد بلیت", value: data?.count },
                        { label: "مبلغ پرداختی", value: data?.payAmount ? data?.payAmount?.toLocaleString() + " ریال" : "" },
                        {
                            label: "تاریخ چاپ",
                            value: data?.confirmationDate
                                ? moment(data?.confirmationDate).format(
                                    "dddd jDD jMMMM jYYYY - HH:mm:ss"
                                )
                                : null,
                        },
                        { label: "سریال بلیت", value: data?.ticketId },
                    ].map((item, index) => (
                        <Grid container key={index} style={{ borderBottom: "1px solid #999" }}>
                            <Grid item xs={4} style={gridItemLeftStyle}>
                                <Typography style={gridTextStyle}>
                                    {item.label}
                                </Typography>
                            </Grid>
                            <Grid item xs={8} style={gridItemRightStyle}>
                                <Typography style={gridTextStyle}>
                                    {item.value}
                                </Typography>
                            </Grid>
                        </Grid>
                    ))}

                    <Box style={qrCodeStyle}>
                        <QRCodeSVG value={String(data?.ticketId)} size={200} />
                    </Box>

                    <Box style={boxRightStyle}>
                        <Typography style={typographyStyle}>
                            ** توجه:
                        </Typography>
                        <Typography style={typographyStyle}>
                            - پس از شروع سانس، وجه پرداختی عودت داده نمی شود
                        </Typography>
                        <Typography style={typographyStyle}>
                            - از آوردن اشیاء قیمتی خودداری فرمایید
                        </Typography>
                        <Typography style={typographyStyle}>
                            - مسئولیت عواقب احتمالی بر عهده مشتری می باشد
                        </Typography>
                        <Box style={boxLeftStyle}>
                            <Typography style={typographyStyle}>
                                تهیه شده توسط فروش الکترونیک (شهرزاد)
                            </Typography>
                        </Box>
                    </Box>
                </div>
            </div>
            
        </div>
    );
};

export default TicketDetails;