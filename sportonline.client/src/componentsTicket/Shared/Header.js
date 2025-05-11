import axios from "axios";
import { useState } from "react";
import { connect } from "react-redux";
import { Button } from "react-bootstrap";
import { logOut, Athorization } from "../Authentication/authService";
import { ToastContainer, toast } from "react-toastify";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toggleMegamenu, toggleSearchBar, toggleNotificationBar, setOffcanvas, } from "../../actions/settingsAction";

const Header = ({
    setOffcanvas,
    offcanvas,
}) => {
    const [scrolled, setScrolled] = useState(0);
    const location = useLocation();
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true" || JSON.parse(localStorage.getItem("isAuthenticated")) === "true";
    const scrollProgress = () => {
        const scrollPx = document.documentElement.scrollTop;
        const winHeightPx =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
        const scrolleda = `${(scrollPx / winHeightPx) * 100}%`;
        setScrolled(scrolleda);
    };
    const navigate = useNavigate();

    window.addEventListener("scroll", scrollProgress);
    const progressBarStyle = {
        width: scrolled,
    };


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
            <nav className="navbar top-navbar">
                <div className="container-fluid">
                    <div className="navbar-left">
                        <div className="navbar-btn">
                            <button
                                type="button"
                                className="btn-toggle-offcanvas"
                                onClick={() => setOffcanvas(!offcanvas)}
                            >
                                <i className="lnr lnr-menu fa fa-bars"></i>
                            </button>
                        </div>
                        <ul className="nav navbar-nav">
                            <li style={{ cursor: "pointer" }}></li>
                        </ul>
                    </div>

                    <div className="navbar-right">
                        <div id="navbar-menu">
                            <ul className="nav navbar-nav">
                                <li>
                                    <span className="icon-menu" style={{ cursor: "pointer" }}>
                                        {isAuthenticated ? (
                                            <Button
                                                onClick={logOut}
                                                className="ml-3"
                                                style={{ marginLeft: "13px" }}
                                                variant="danger"
                                            >
                                                <FontAwesomeIcon
                                                    icon={solid.faSignOutAlt}
                                                    className="ml-3 mr-3"
                                                    style={{ marginLeft: "8px" }}
                                                />
                                                خروج
                                            </Button>
                                        ) : (
                                            <Button
                                                onClick={Athorization}
                                                className="ml-3"
                                                style={{ marginLeft: "13px" }}
                                                variant="danger"
                                            >
                                                <FontAwesomeIcon
                                                    icon={solid.faUserGear}
                                                    className="ml-3 mr-3"
                                                    style={{ marginLeft: "8px" }}
                                                />
                                                ورود کاربران
                                            </Button>
                                        )}
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="progress-container">
                    <div
                        style={progressBarStyle}
                        className="progress-bar"
                        id="myBar"
                    ></div>
                </div>
            </nav>
        </>
    );
};

const mapStateToProps = (state) => ({
    isMegaMenu: state.settings.isMegaMenu,
    offcanvas: state.settings.offcanvas,
});

const mapDispatchToProps = (dispatch) => ({
    toggleMegamenu: (e) => dispatch(toggleMegamenu(e)),
    toggleSearchBar: (e) => dispatch(toggleSearchBar(e)),
    toggleNotificationBar: (e) => dispatch(toggleNotificationBar(e)),
    setOffcanvas: (e) => dispatch(setOffcanvas(e)),
});
export default connect(mapStateToProps, mapDispatchToProps)(Header);
