import axios from "axios";
import { Add, Remove } from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import React, { useState, useRef, useEffect } from "react";
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { Modal, Box, Typography, Button, IconButton, Grid, styled, Divider } from '@mui/material';

const StyledIconButton = styled(IconButton)(({ theme, variant }) => ({
    backgroundColor: variant === 'minus' ? theme.palette.common.white : theme.palette.primary.main,
    color: variant === 'minus' ? theme.palette.primary.main : theme.palette.common.white,
    borderRadius: '0.5rem',
    '&:hover': {
        backgroundColor: variant === 'minus' ? theme.palette.grey[100] : theme.palette.primary.dark,
    },
    width: '32px',
    height: '32px',
    padding: 0,
    border: variant === 'minus' ? `1px solid ${theme.palette.primary.main}` : 'none',
}));

const StyledInput = styled('input')(() => ({
    textAlign: 'center',
    padding: 0,
    border: 'none',
    outline: 'none',
    width: '40px',
    '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
        '-webkit-appearance': 'none',
        margin: 0,
    },
    '-moz-appearance': 'textfield',
}));



const QuantitySelector = ({ value, onChange, sx }) => {
    const handleIncrement = () => {
        if (value < 15)
            onChange(value + 1);
    };

    const handleDecrement = () => {
        if (value > 0)
            onChange(value - 1);
    };

    return (
        <Grid container alignItems="center" sx={{ ...sx, display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '0px' }}>
            <Grid item>
                <StyledIconButton onClick={handleDecrement} size="small" variant={'minus'}>
                    <Remove />
                </StyledIconButton>
            </Grid>
            <Grid item >
                <StyledInput
                    type="number"
                    value={value}
                    onChange={(e) => {
                        if (!isNaN(e.target.value) && e.target.value !== "" && e.target.value < 16) {
                            onChange(Number(e.target.value));
                        }
                        if (e.target.value === "") {
                            onChange("")
                        }
                    }}
                />
            </Grid>
            <Grid item>
                <StyledIconButton onClick={handleIncrement} size="small">
                    <Add />
                </StyledIconButton>
            </Grid>
        </Grid>
    );
};

const PaymentModal = ({
    open,
    onClose,
    modalError,
    setModalError,
    openModal,
    ticketReservation,
    paymentShow,
    setIsAuth,
    formD,
    setFormD
}) => {
    const isShahrzaad = JSON.parse(sessionStorage.getItem('token'))?.isShahrzad;

    const [balanceAmount, setBalanceAmount] = useState(null);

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

    useEffect(() => {
        if (isShahrzaad) {
            balance();
        }
    }, [isShahrzaad]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible" && isShahrzaad) {
                balance();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [isShahrzaad]);

    const handleClose = () => {
        onClose();
        setIsAuth(false);
        setModalError('');
    };

    const handleQuantityChange = (newCount) => {
        setFormD({ ...formD, count: Number(newCount) });
    };

    return (
        <Modal
            open={open}
            onClose={handleClose}
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={{
                width: 400,
                bgcolor: 'background.paper',
                border: 'none',
                boxShadow: 24,
                p: 4,
                direction: 'rtl',
                position: 'relative'
            }}>
                <IconButton
                    onClick={handleClose}
                    sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8, color: 'text.primary',
                    }}
                >
                    <CloseIcon />
                </IconButton>
                {modalError && (
                    <Typography sx={{ color: 'red', textAlign: 'left', mb: 2 }}>
                        {modalError}
                    </Typography>
                )}
                <Typography id="modal-modal-title" sx={{ textAlign: "left", fontSize: "18px", mb: 2 }}>
                    خرید بلیت
                </Typography>

                <Box dangerouslySetInnerHTML={{ __html: paymentShow }} />

                < Grid item xs={12} md={8} >

                    {isShahrzaad && (<Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexDirection: "row-reverse",
                            alignItems: "center",
                            my: 2,
                            border: "1px solid #e0e0e0",
                            padding: "8px",
                            borderRadius: "8px",
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Typography
                                variant="body1"
                                color="text.primary"
                                sx={{
                                    textAlign: "right",
                                    fontSize: "12px",
                                    marginLeft: "8px",
                                }}
                            >
                                اعتبار کیف پول شهروندی
                            </Typography>
                            <img
                                src="https://web.shahrzaad.city/assets/wallet-black-1e85dfeb.svg"
                                alt="Wallet Icon"
                                style={{ width: "20px", height: "20px" }}
                            />
                        </Box>
                        <Typography
                            variant="body1"
                            color="text.dark"
                            sx={{
                                textAlign: "left",
                                fontSize: "12px",
                            }}
                        >
                            {" " + balanceAmount?.toLocaleString()} ریال
                        </Typography>
                    </Box>)}

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row-reverse",
                            alignItems: "center",
                            gap: "1rem",
                        }}
                    >
                        <Box
                            sx={{
                                width: "5rem",
                                height: "5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgb(247, 247, 247)",
                                borderRadius: "0.5rem",
                                border: "1px solid rgb(239, 239, 239)",
                            }}
                        >
                            <img
                                src="https://web.shahrzaad.city/assets/location-large-primary-5ce27c58.svg"
                                alt="Calendar Icon"
                                style={{ width: "42px", height: "42px" }}
                            />
                        </Box>
                        <Box sx={{ flex: 1, textAlign: "left", direction: "rtl" }}>

                            <Typography
                                color="#1976d2"
                                sx={{ fontSize: "12px", fontWeight: "700", mt: 1 }}
                            >
                                {openModal?.field}
                            </Typography>
                            <Typography
                                color="text.primary"
                                sx={{ fontSize: "12px", mt: 1 }}
                            >
                                <span>مکان  : </span>
                                <span style={{ fontWeight: "700" }}>{openModal?.place}</span>
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row-reverse",
                            alignItems: "center",
                            gap: "1rem",
                        }}
                    >
                        <Box
                            sx={{
                                width: "5rem",
                                height: "5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgb(247, 247, 247)",
                                borderRadius: "0.5rem",
                                border: "1px solid rgb(239, 239, 239)",
                            }}
                        >
                            <img
                                src="https://web.shahrzaad.city/assets/calendar-large-9d4c642d.svg"
                                alt="Calendar Icon"
                                style={{ width: "42px", height: "42px" }}
                            />
                        </Box>
                        {/* اطلاعات */}
                        <Box sx={{ flex: 1, textAlign: "left", direction: "rtl" }}>

                            <Typography
                                color="#1976d2"
                                sx={{ fontSize: "12px", fontWeight: "700", mt: 1 }}
                            >
                                {openModal?.persianStartDate}
                            </Typography>
                            <Typography
                                color="text.primary"
                                sx={{ fontSize: "12px", mt: 1 }}
                            >
                                ساعت شروع :  {openModal?.persianStartTime}
                            </Typography>
                            <Typography
                                color="text.primary"
                                sx={{ fontSize: "12px", mt: 1 }}
                            >
                                ساعت پایان : {openModal?.persianFinishTime}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />


                    <Box
                        sx={{
                            mb: 1,
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexDirection: "row-reverse",
                        }}
                    >
                        <Typography
                            variant="body1"
                            color="dark"
                            sx={{ fontSize: "14px" }}
                        >
                            تعداد
                        </Typography>
                        <Box>
                            <QuantitySelector
                                value={formD.count}
                                onChange={handleQuantityChange}
                                sx={{ direction: "rtl", width: "100%" }}
                            />
                        </Box>
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", flexDirection: "row-reverse", mt: 2, }}>
                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{ textAlign: "right", fontSize: "14px" }}
                        >
                            قیمت
                        </Typography>
                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{ textAlign: "left", fontSize: "14px" }}
                        >
                            {openModal?.price?.toLocaleString() + " ریال"}
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", flexDirection: "row-reverse", mt: 2, }}>
                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{ textAlign: "right", fontSize: "14px", fontWeight: "700" }}
                        >
                            قیمت کل
                        </Typography>
                        <Typography
                            variant="body1"
                            color="text.primary"
                            sx={{ textAlign: "left", fontSize: "14px", fontWeight: "700" }}
                        >
                            {(openModal?.price * formD?.count)?.toLocaleString() + " ریال"}
                        </Typography>
                    </Box>

                    <Divider sx={{ mt: 2, mb: 2 }} />

                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
                        <Button
                            onClick={() => {
                                if (isShahrzaad === true && balanceAmount < (openModal?.price * formD?.count)) {
                                    window.location.href = `https://web.shahrzaad.city/wallet?value=${(openModal?.price * formD?.count) - balanceAmount}&tab=2`;
                                }
                                else {
                                    ticketReservation(formD?.count);
                                }
                            }}
                            disabled={formD?.count === 0}
                            variant="contained"
                            color="primary"
                            sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                        >
                            {isShahrzaad === true && balanceAmount < (openModal?.price * formD?.count) ? (
                                <><ArrowBackIosNewIcon sx={{ ml: 1 }} />
                                    {`افزایش موجودی ${((openModal?.price * formD?.count) - balanceAmount)?.toLocaleString()} ریال`}

                                </>
                            ) : (
                                "خرید بلیت"
                            )}
                        </Button>
                    </Box>


                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>

                        <Button
                            onClick={handleClose}
                            variant="outlined"
                            color="error"
                            sx={{ width: '100%' }}
                        >
                            انصراف
                        </Button>
                    </Box>
                </Grid>
            </Box>
        </Modal>
    );
};

export default PaymentModal;