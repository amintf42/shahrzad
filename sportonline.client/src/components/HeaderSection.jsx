import LocalMall from "@mui/icons-material/LocalMall";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    return (
        <div id="header-container" style={{ width: "100%" }}>
            <div id="center">
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                    }}
                >
                    {window.location.pathname == "/" ? (
                        <img src="https://web.shahrzaad.city/assets/logo-shahrzad-black-ad20fe0f.svg" />
                    ) : (
                        <div
                            onClick={() => {
                                navigate("/");
                            }}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                cursor: "pointer",
                            }}
                        >
                            <ArrowForwardIcon />
                            بازگشت
                        </div>
                    )}
                    <div id="header-big">
                        <p
                            style={{
                                fontWeight: "bold",
                                display: "flex",
                                alignItems: "center",
                                fontSize: "0.875rem",
                                marginRight: "50px",
                                marginLeft: "22px",
                            }}
                        >
                            خدمات شهرزاد <KeyboardArrowDown />
                        </p>
                        <p
                            style={{
                                fontWeight: "bold",
                                display: "flex",
                                alignItems: "center",
                                fontSize: "0.875rem",
                                margin: "0 22px",
                            }}
                        >
                            سوالات متداول
                        </p>
                        <p
                            style={{
                                fontWeight: "bold",
                                display: "flex",
                                alignItems: "center",
                                fontSize: "0.875rem",
                                margin: "0 22px",
                            }}
                        >
                            درباره شهرزاد
                        </p>
                    </div>
                </div>
                <div style={{ display: "flex" }}>
                    <div id="cart-btn">
                        <div id="cart-count">۰</div>
                        <p
                            style={{
                                fontSize: "14px",
                                color: "white",
                                fontFamily: "IRANSansXFaNum",
                            }}
                        >
                            سبد خرید
                        </p>
                        <LocalMall sx={{ fontSize: "22px", color: "white" }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
