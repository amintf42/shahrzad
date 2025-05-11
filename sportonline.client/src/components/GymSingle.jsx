import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    Autocomplete,
    TextField,
    Button,
    Box,
    Tabs,
    Tab,
    Divider,
    Grid,
    Typography,
    Container,
    CssBaseline,
    Badge,
    CircularProgress,
    Modal,
    IconButton,
    createTheme,
    ThemeProvider,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Snackbar,
    Alert
} from "@mui/material";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import Skeleton from "@mui/material/Skeleton";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import fetchToken from "../APP/Api/fetchToken";
import ManIcon from "@mui/icons-material/Man";
import WomanIcon from "@mui/icons-material/Woman";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import RedeemIcon from "@mui/icons-material/Redeem";
import MoreTimeIcon from "@mui/icons-material/MoreTime";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import { ToastContainer, toast } from "react-toastify";
import ImageSlider from "./ImageSlider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LoadMap from "./Map";
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import Paper from "@mui/material/Paper";
import Tag from '@mui/material/Chip';

import PaymentModal from './PaymentModal';

const cacheRtl = createCache({
    key: "muirtl",
    stylisPlugins: [prefixer, rtlPlugin],
    prepend: true,
});

const theme = createTheme({
    direction: 'rtl',
    typography: {
        fontFamily: 'IRANSansXFaNum',
    },
});

function e2pNumber(s) {
    s += "";
    return s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
}

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3, direction: "rtl" }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        "aria-controls": `simple-tabpanel-${index}`,
    };
}

function BasicTabs({ value, setValue, loading, data, assets }) {
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: "100%", direction: "ltr" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider", direction: "ltr" }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                >
                    <Tab
                        sx={{ fontFamily: "IRANSansXFaNum", fontSize: "14 !important", direction: "rtl", textAlign: "left" }}
                        label="توضیحات"
                        {...a11yProps(0)}
                    />
                    <Tab
                        sx={{ fontFamily: "IRANSansXFaNum", fontSize: "14 !important", direction: "rtl", textAlign: "left" }}
                        label="امکانات"
                        {...a11yProps(1)}
                    />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                <Typography variant="h6" component="h6" sx={{ direction: "rtl", textAlign: "left", fontFamily: "IRANSansXFaNum", FontFace: "IRANSansXFaNum", fontSize: "14 !important" }}>توضیحات</Typography>
                <Box mt={2}>
                    <Box display="flex" width="100%" justifyContent="flex-end">
                        <Typography ml={2}>
                            {loading ? (
                                <Skeleton
                                    animation="wave"
                                    variant="text"
                                    sx={{ fontSize: "1rem", width: "150px" }}
                                />
                            ) : (
                                data?.resultData?.result?.title
                            )}
                        </Typography>
                        <Typography color="text.secondary" sx={{ ml: 1 }}>نام مجموعه </Typography>
                    </Box>
                    <Divider sx={{ mt: 2 }} />
                    <Box display="flex" width="100%" mt={2} justifyContent="flex-end">
                        <Typography ml={2}>
                            {loading ? (
                                <Skeleton
                                    animation="wave"
                                    variant="text"
                                    sx={{ fontSize: "1rem", width: "150px" }}
                                />
                            ) : (
                                <>
                                    {data?.resultData?.result?.complexType === "هردو"
                                        ? "آبی و غیرآبی"
                                        : data?.resultData?.result?.complexType}
                                </>
                            )}
                        </Typography>
                        <Typography color="text.secondary" sx={{ ml: 1 }}>نوع مجموعه</Typography>
                    </Box>
                    <Divider sx={{ mt: 2 }} />
                    <Box display="flex" width="100%" mt={2} justifyContent="flex-end">
                        <Typography ml={2}>
                            {loading ? (
                                <Skeleton
                                    animation="wave"
                                    variant="text"
                                    sx={{ fontSize: "1rem", width: "150px" }}
                                />
                            ) : (
                                    data?.resultData?.result?.phone? e2pNumber(`021-${data?.resultData?.result?.phone}`):""
                            )}
                        </Typography>
                        <Typography color="text.secondary" sx={{ ml: 1 }}>تلفن مجموعه</Typography>
                    </Box>
                    <Divider sx={{ mt: 2 }} />
                    <Box display="flex" width="100%" mt={2} justifyContent="flex-end">
                        <Typography ml={2}>
                            {loading ? (
                                <Skeleton
                                    animation="wave"
                                    variant="text"
                                    sx={{ fontSize: "1rem", width: "150px" }}
                                />
                            ) : (
                                data?.resultData?.result?.address
                            )}
                        </Typography>
                        <Typography color="text.secondary" sx={{ ml: 1 }}>آدرس</Typography>
                    </Box>
                    <Divider sx={{ mt: 2 }} />
                </Box>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                <Typography variant="h6" component="h6" sx={{ textAlign: "left", direction: "rtl", fontFamily: "IRANSansXFaNum", FontFace: "IRANSansXFaNum", fontSize: "14 !important" }}>امکانات</Typography>
                <Box display="flex" flexDirection="column" mt={2} >
                    {assets?.map((a, index) => {
                        return (
                            <Box key={index} display="flex" alignItems="center" mb={1} justifyContent="flex-end">
                                <Typography sx={{ textAlign: "right" }}>{a}</Typography>
                                {a === "پارکینگ" && <LocalParkingIcon sx={{ mr: 1 }} />}
                                {a === "بوفه" && <RestaurantIcon sx={{ mr: 1 }} />}

                            </Box>
                        );
                    })}
                </Box>
            </CustomTabPanel>
        </Box>
    );
}

export default function GymSingle() {
    const navigate = useNavigate();
    const fullUrl = window.location.href;

    const isShahrzaad = JSON.parse(sessionStorage.getItem('token'))?.isShahrzad;

    const [errors, setErrors] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);
    const [mainImage, setMainImage] = useState('');
    const [modalError, setModalError] = useState('');
    const [snackbarOpen, setSnackbarOpen] = useState(false); 
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success"); 


    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    function BasicTable({ rows}) {
        return (
            <Container sx={{ mt: 4 }} fixed>
                <Grid container spacing={5} direction="rtl" justifyContent="flex-end">
                    {rows?.map((row) => (
                        <Grid
                            item
                            xs={12}
                            sm={6}  
                            md={6} 
                            lg={4}  
                            key={row.id}
                        >
                            <Paper
                                elevation={0} 
                                sx={{
                                    bgcolor: "#fff",
                                    borderRadius: "10px",
                                    padding: "20px",
                                    minHeight: "150px",
                                    direction: "rtl",
                                    border: "1px solid #E5E5E5", 
                                    textAlign: "right",
                                }}
                            >
                                <Box
                                    sx={{
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="h6" sx={{ mb: 2 }}>
                                        {row?.field}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="body1" color="text.secondary">
                                        جنسیت
                                    </Typography>
                                    <Typography variant="body1" color="text.primary">
                                        {row?.gender}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="body1" color="text.secondary">
                                        ظرفیت
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: row?.remainingCapacity < 5 ? "red" : "green",
                                        }}
                                    >
                                        {row?.remainingCapacity}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="body1" color="text.secondary">
                                        تاریخ
                                    </Typography>
                                    <Typography variant="body1" color="text.primary">
                                        {row?.persianStartDate}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="body1" color="text.secondary">
                                        سانس
                                    </Typography>
                                    <Typography variant="body1" color="text.primary">
                                        {row?.persianFinishTime} - {row?.persianStartTime}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        mb: 1,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="body1" color="text.secondary">
                                        مکان
                                    </Typography>
                                    <Typography variant="body1" color="text.primary">
                                        {row?.place}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: 'row-reverse',
                                    }}
                                >
                                    <Typography variant="body1" color="text.primary">
                                        قیمت
                                    </Typography>
                                    <Typography variant="body1" color="text.primary">
                                        {row?.price?.toLocaleString() + " ریال"}
                                    </Typography>
                                </Box>
                                <Divider sx={{ mt: 2, mb: 2 }} />
                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="primary"
                                    onClick={() => {
                                        setSessionId(row?.id);
                                        setOpenModal(row);
                                    }}
                                >
                                    خرید بلیت
                                </Button>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        );
    }


    const [data, setData] = useState({});
    const [sessionId, setSessionId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadingFields, setLoadingFields] = useState(false);
    const [searching, setSearching] = useState(false);
    const [sessions, setSessions] = useState([]);
    const [gender, setGender] = useState(null);
    const [fields, setFields] = useState([]);
    const [field, setField] = useState(0);
    const [assets, setAssets] = useState();
    const [date, setDate] = useState(new Date());
    const [value, setValue] = useState(0);
    const [formD, setFormD] = useState({
        phone: "",
        count: 1,
        isAgain: false,
        timer: 0,
    });
    const [timer, setTimer] = useState(0);
    const [isAuth, setIsAuth] = useState(false);
    const [paymentShow, setPaymentShow] = useState("");
    const { id } = useParams();
    if (id !== null) {
        localStorage.setItem("complexId", id);
    }

    const getSessionTimeResultByDate = async () => {
        try {
            setSearching(true);
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/getcomplex/GetSessionTimeResultByDate`,
                {
                    complexId: id,
                    gender: gender,
                    fieldId: field,
                    fromDate: date?.toDate()?.toISOString(),
                },
                {
                    headers: {
                        Authorization: JSON.parse(localStorage.getItem("apiToken")),
                    },
                }
            )
                .then((response) => {
                    console.log(response);
                    if (response.data.type === 2) {
                        setSnackbarMessage(response.data.message);
                        setSnackbarSeverity("error");
                        setSnackbarOpen(true);

                    }
                    setSearching(false);
                    setSessions(response?.data?.resultData?.result);
                });
        } catch (error) {
            setSearching(false);
            setSnackbarMessage("خطا در دریافت اطلاعات سانس ها");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };

    const getFields = async (id, gender) => {
        try {
            setLoadingFields(true);
            const token = await fetchToken();
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/getcomplex/GetComplexField?complexId=${id}&Gender=${gender}`,
                {
                    headers: {
                        Authorization: JSON.parse(localStorage.getItem("apiToken")),
                    },
                }
            );
            setLoadingFields(false);
            let array_temp = [];
            response?.data?.resultData?.result?.forEach((field) => {
                array_temp?.push({
                    ...field,
                    value: field?.fieldId,
                    label: field?.field,
                });
            });
            setFields(array_temp);
        } catch {
            setLoadingFields(false);
            setFields([]);
            setSnackbarMessage("خطا در دریافت اطلاعات رشته ها");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);

        }
    };

    const getAssets = async (id) => {
        try {
            const token = await fetchToken();
            const { data } = await axios.get(
                `${process.env.REACT_APP_API_URL}/getcomplex/GetComplexAssets?id=${id}`
            );
            let array_assets = [];
            data?.resultData?.result?.complex?.forEach((ca) => {
                array_assets.push(ca?.typeTitle);
            });
            setAssets(array_assets);
        } catch {
        }
    };

    const getGym = async (id) => {
        const token = await fetchToken();
        setLoading(true);
        axios
            .get(
                `${process.env.REACT_APP_API_URL}/getcomplex/GetComplexById?id=${id}`,
                {
                    headers: {
                        Authorization: JSON.parse(localStorage.getItem("apiToken")) || token,
                    },
                }
            )
            .then((res) => {
                setData(res?.data);
                setLoading(false);
                if (res?.data?.resultData?.result?.images && res?.data?.resultData?.result?.images.length > 0) {
                    setMainImage(res.data.resultData.result.images[0]);
                }
            })
            .catch((err) => {
                setLoading(false);
                setSnackbarMessage("خطا در دریافت اطلاعات مجموعه");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            });
    };

    useEffect(() => {
        getGym(id);
        getAssets(id);
    }, [id]);

    useEffect(() => {
        if (gender) {
            getFields(id, gender);
        }
    }, [gender, id]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const phoneRegexp = /((0?9)|(\+?989))\d{2}\W?\d{3}\W?\d{4}/g;

    const ticketReservation = async (count) => {

        const input = {
            count: count,
            sessionId,
            complexId: parseInt(id),
            mobile: JSON.parse(sessionStorage.getItem('userInfo'))?.Mobile,
        };
        try {
            await axios
                .post(
                    `${process.env.REACT_APP_API_URL}/getcomplex/TicketReservation`,
                    input,
                    {
                        headers: {
                            Authorization: JSON.parse(localStorage.getItem("apitoken")),
                        },
                    }
                )
                .then((res) => {
                    if (res.data.code == 200) {
                        localStorage.setItem(
                            "reserveId",
                            res?.data?.resultData?.result?.result?.reserveId
                        );
                        localStorage.setItem(
                            "trackingCode",
                            res?.data?.resultData?.result?.result?.trackingCode
                        );
                        const sessionData = sessions?.find((s) => s?.id == sessionId);
                        localStorage.setItem("sessionInfo", JSON.stringify(sessionData));

                        if (isShahrzaad) {
                            Purchase();
                        } else {
                            landingPay();
                        }
                    }
                });
        } catch (error) {
            setSnackbarMessage("خطا در رزرو بلیت");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };

    const landingPay = () => {
        console.log(formD);
        const input = {
            complexId: id,
            sessionId: sessionId,
            mobile: JSON.parse(sessionStorage.getItem('userInfo'))?.Mobile,
            amount: openModal?.price * formD?.count,
        };
        try {
            axios
                .post(`${process.env.REACT_APP_API_URL}/Payment/LandingPay`, input, {
                    headers: {
                        Authorization: JSON.parse(localStorage.getItem("apitoken")),
                    },
                })
                .then((res) => {
                    setPaymentShow(res?.data);
                });
        } catch (error) {
            setSnackbarMessage("خطا در انجام پرداخت");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };

    const Purchase = async () => {
        const userInfo = JSON.parse(sessionStorage.getItem('userInfo'));
        const token = JSON.parse(sessionStorage.getItem('token'));

        setModalError('');


        if (!userInfo || !token || !token.access_token) {
            setModalError("لطفا ابتدا وارد حساب کاربری خود شوید");
            return;
        }

        const input = {
            mobile: userInfo.Mobile,
            complexId: id,
            sessionId: sessionId,
            amountAfterDiscount: openModal?.price * formD?.count,
            amountBeforeDiscount: openModal?.price * formD?.count,
            token: JSON.parse(sessionStorage.getItem('token'))
        };

        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}/Payment/Purchase`, input, {
                headers: {
                    access_token: token?.access_token
                },
            });
            if (response?.data?.resultData?.result) {
                const paymentData = response.data.resultData.result[0];
                const queryParams = new URLSearchParams({
                    entityId: paymentData.entityId,
                    terminalID: paymentData.terminalID,
                    rrn: paymentData.rrn,
                    stan: paymentData.stan,
                    transactionDate: paymentData.transactionDate,
                    amount: openModal?.price * formD?.count,
                    sessionId: sessionId
                }).toString();

                navigate(`/PaymentRedirect?${queryParams}`);
            } else {
                console.log(response);
                setModalError(response.data.message);
            }
        } catch (error) {
            console.error("Error during purchase:", error);
            setModalError("خطا در برقراری ارتباط با سرور");
        }
    };
    useEffect(() => {
        document.forms[0]?.submit();
    }, [paymentShow]);

    useEffect(() => {
        setErrors("");
    }, [date]);

    const handleSnackbarClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbarOpen(false);
    };


    return (
        <ThemeProvider theme={theme}>
            <CacheProvider value={cacheRtl}>
                <CssBaseline />
                <Container maxWidth="lg" sx={{ mt: 4, direction: "rtl" }}>
                    <ToastContainer />
                    <Snackbar
                        open={snackbarOpen}
                        autoHideDuration={6000}
                        onClose={handleSnackbarClose}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                    >
                        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%', fontFamily: 'IRANSansXFaNum' }}>
                            {snackbarMessage}
                        </Alert>
                    </Snackbar>
                    <PaymentModal
                        open={Boolean(openModal)}
                        onClose={() => { setOpenModal(false) }}
                        modalError={modalError}
                        setModalError={setModalError}
                        openModal={openModal}
                        ticketReservation={ticketReservation}
                        paymentShow={paymentShow}
                        setIsAuth={setIsAuth}
                        formD={formD}
                        setFormD={setFormD}
                    />

                    {screenWidth <= 900 && screenWidth > 500 && mainImage && (
                        <Box
                            sx={{
                                width: "100%",
                                maxHeight: "300px",
                                overflow: "hidden",
                                display: 'flex',
                                justifyContent: 'center',
                                marginBottom: "10px",

                            }}
                        >
                            <img src={mainImage} alt="Complex" style={{ width: "100%", maxHeight: '300px', objectFit: 'cover' }} />
                        </Box>
                    )}

                    {screenWidth <= 900 && (
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                                bgcolor: "#F6F7FB",
                                p: 2,
                                mb: 2,
                                direction: "rtl"
                            }}
                        >
                            <Typography variant="h6" sx={{ cursor: "pointer", textAlign: 'right' }}>
                                مجموعه ها
                            </Typography>
                        </Box>
                    )}

                    {screenWidth > 1000 && (
                        <ImageSlider />
                    )}
                    {screenWidth <= 1000 && (
                        <img
                            src="/images/water.jpg"
                            style={{
                                width: "100%",
                                height: "auto",
                                maxHeight: "220px",
                                objectFit: "cover",
                            }}
                        />
                    )}


                    <Grid container spacing={6}>
                        <Grid item xs={12} md={12}>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    flexDirection: "row-reverse",
                                    mt: 2

                                }}
                            >
                                <Typography variant="h6" component="h6" sx={{ textAlign: "right" }}>
                                    {loading ? (
                                        <Skeleton variant="text" width={250} />
                                    ) : (
                                        `مجموعه ${data?.resultData?.result?.title ?? ""}`
                                    )}
                                </Typography>
                                <Link to="/">
                                    <IconButton>
                                        <ArrowBackIcon sx={{ fontSize: "30px", color: "black" }} />
                                    </IconButton>
                                </Link>
                            </Box>
                            <Divider sx={{ mt: 2, mb: 3 }} />
                        </Grid>
                        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Paper elevation={0} sx={{ p: 2, direction: "rtl", flex: 1, border: "1px solid #E5E5E5", }}>
                                <BasicTabs
                                    setValue={setValue}
                                    value={value}
                                    data={data}
                                    loading={loading}
                                    assets={assets}
                                />
                            </Paper>
                        </Grid>
                        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Paper elevation={0} sx={{p: 2, direction: "rtl",flex: 1,border: "1px solid #E5E5E5",}}>
                                <Typography variant="h6" component="h6" sx={{ textAlign: "left" }}>مشاهده سانس</Typography>
                                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", mt: 2 }}>
                                    <Typography sx={{ textAlign: "right", mb: 1 }}>جنسیت</Typography>
                                    <FormControl fullWidth>
                                        <InputLabel id="gender-label" >{gender === null ? 'انتخاب کنید' : ''}</InputLabel>
                                        <Select
                                            labelId="gender-label"
                                            id="gender-select"
                                            sx={{
                                                textAlign: 'left',
                                                '& .MuiOutlinedInput-root': {
                                                    '& fieldset': {
                                                        borderColor: '#E5E5E5',
                                                    },
                                                    '&:hover fieldset': {
                                                        borderColor: '#E5E5E5',
                                                    },
                                                    '&.Mui-focused fieldset': {
                                                        borderColor: '#E5E5E5',
                                                    },
                                                }
                                            }}
                                            value={gender}
                                            label={gender === null ? 'انتخاب کنید' : ''}

                                            onChange={(e) => {
                                                setErrors("");
                                                setGender(e.target.value);
                                            }}
                                            error={errors === "جنسیت را مشخص کنید"}
                                            MenuProps={{
                                                sx: {
                                                    "& .MuiMenuItem-root": {
                                                        textAlign: "right"
                                                    }
                                                }
                                            }}
                                        >
                                            <MenuItem value={214}>مرد</MenuItem>
                                            <MenuItem value={215}>زن</MenuItem>
                                        </Select>
                                        {errors === "جنسیت را مشخص کنید" && <Typography sx={{ color: "red" }}>{errors}</Typography>}
                                    </FormControl>
                                </Box>


                                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", mt: 2 }}>
                                    <Typography sx={{ textAlign: "right", mb: 1 }}>رشته</Typography>
                                    <FormControl fullWidth>
                                        <InputLabel id="field-label" data-shrink="false">{field === null ? 'انتخاب کنید' : ''}</InputLabel>
                                        <Select
                                            labelId="field-label"
                                            id="field-select"
                                            sx={{
                                                textAlign: 'left',
                                                '& .MuiOutlinedInput-root': {
                                                    '& fieldset': {
                                                        borderColor: '#E5E5E5',
                                                    },
                                                    '&:hover fieldset': {
                                                        borderColor: '#E5E5E5',
                                                    },
                                                    '&.Mui-focused fieldset': {
                                                        borderColor: '#E5E5E5',
                                                    },
                                                }
                                            }}
                                            value={field}
                                            label={field === null ? 'انتخاب کنید' : ''}
                                            onChange={(e) => {
                                                setErrors("");
                                                setField(e.target.value);
                                            }}
                                            error={errors === "رشته را انتخاب کنید"}
                                            MenuProps={{
                                                sx: {
                                                    "& .MuiMenuItem-root": {
                                                        textAlign: "right"
                                                    }
                                                }
                                            }}
                                        >
                                            {fields?.map((option) => (
                                                <MenuItem key={option?.value} value={option?.value}>{option?.label}</MenuItem>
                                            ))}
                                        </Select>
                                        {errors === "رشته را انتخاب کنید" && <Typography sx={{ color: "red" }}>{errors}</Typography>}
                                    </FormControl>
                                </Box>
                                <Typography sx={{ mt: 2, textAlign: "left" }}>تاریخ</Typography>
                                <DatePicker
                                    calendar={persian}
                                    locale={persian_fa}
                                    onChange={setDate}
                                    minDate={new Date().setDate(new Date().getDate() )}
                                    maxDate={new Date().setDate(new Date().getDate() + 3)}
                                    containerStyle={{
                                        width: "100%",
                                        marginTop: "15px",
                                        direction: "rtl",
                                        borderColor: "#E5E5E5",
                                    }}
                                    style={{
                                        width: "100%",
                                        height: "50px",
                                        border: "1px solid #E5E5E5",
                                        padding: "5px",
                                        borderRadius: "5px",
                                        textAlign: "right",
                                        marginTop:"-3px"
                                    }}
                                />
                                <Typography sx={{ color: "#ad3931", mt: 1, textAlign: "right" }}>
                                    {errors === "تاریخ را مشخص کنید" ? errors : ""}
                                </Typography>

                                <Box textAlign="right" direction="ltr" mt={2}>
                                    <Button
                                        onClick={() => {
                                            if (!gender) {
                                                return setErrors("جنسیت را مشخص کنید");
                                            }
                                            if (!field) {
                                                return setErrors("رشته را انتخاب کنید");
                                            }
                                            if (!date) {
                                                return setErrors("تاریخ را مشخص کنید");
                                            }
                                            getSessionTimeResultByDate();
                                        }}
                                        variant="outlined"
                                    >
                                        {searching ? <CircularProgress size={24} /> : "جستجو کنید"}
                                    </Button>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12}>
                            {sessions?.length > 0 && (
                                <>
                                    <Typography gutterBottom sx={{ textAlign: "left", fontSize: "20px" }}>
                                        سانس‌ها
                                    </Typography>
                                    <BasicTable rows={sessions} />
                                </>
                            )}
                        </Grid>

                        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Paper elevation={0} sx={{ p: 2, direction: "rtl", flex: 1, border: "1px solid #E5E5E5", }}>
                                <Typography variant="h6" component="h6" sx={{ textAlign: "left", fontFamily: "IRANSansXFaNum" }}>سانس‌ها</Typography>
                                <Box mt={2}>
                                    <Box display="flex" alignItems="center" mb={2} justifyContent="flex-end">

                                        آقایان
                                        <ManIcon sx={{ mr: 1 }} />
                                    </Box>
                                    <Divider />
                                    <Box display="flex" alignItems="center" mt={2} justifyContent="flex-end">

                                        بانوان
                                        <WomanIcon sx={{ mr: 1 }} />
                                    </Box>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Paper elevation={0} sx={{ p: 2, direction: "rtl", flex: 1, border: "1px solid #E5E5E5", }}>
                                <Typography variant="h6" component="h6" sx={{ textAlign: "left", fontFamily: "IRANSansXFaNum" }}>ویژگی‌ها</Typography>
                                <Box mt={2}>
                                    <Box display="flex" alignItems="center" mb={2} justifyContent="flex-end">
                                        بدون نیاز به چاپ بلیت
                                        <AccountBalanceWalletIcon sx={{ mr: 1 }} />

                                    </Box>
                                    <Box display="flex" alignItems="center" mb={2} justifyContent="flex-end">
                                        بهره‌مندی از تخفیف‌های ویژه
                                        <RedeemIcon sx={{ mr: 1 }} />

                                    </Box>
                                    <Box display="flex" alignItems="center" mb={2} justifyContent="flex-end">
                                        صرفه‌جویی در زمان و دسترسی آسان
                                        <MoreTimeIcon sx={{ mr: 1 }} />


                                    </Box>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12}>
                            <LoadMap
                                panelId="mapPanel"
                                pointerId="mapPointer"
                                location={data?.resultData?.result?.location}
                            />
                        </Grid>
                    </Grid>
                </Container>
            </CacheProvider>
        </ThemeProvider>
    );
}