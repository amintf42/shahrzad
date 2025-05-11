import React, { Component } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import MetisMenu from "react-metismenu";
import { Link } from "react-router-dom";

import { MenuAction, setOffcanvas } from "../../actions/settingsAction";
import metisMenu, { dynamicMenu } from "./metisMenu";
import DefaultLink from "./DefaultLink";
import { Dropdown } from "react-bootstrap";
import {
    setMiniSidebarMenuOn,
    setMiniHover,
} from "../../actions/settingsAction";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Menu = () => {
    const dispatch = useDispatch();
    const { miniSidebar, miniSideMenuOn, offcanvas, miniHover, menuList } =
        useSelector((state) => state.settings);
    const location = useLocation();
    const toggleSubMenu = (e) => {
        let menucClass = "";
        if (e.itemId) {
            const subClass = e.items.map((menuItem) => {
                if (
                    menuItem.id === "main" ||
                    menuItem.id === "app" ||
                    menuItem.id === "extra" ||
                    menuItem.id === "ui"
                ) {
                    menucClass = "header";
                }
                if (menuItem.to === location.pathname) {
                    menucClass = "";
                } else {
                    menucClass = "collapse";
                }
                return menucClass;
            });
            return subClass;
            // return "collapse";
        } else {
            return e.visible ? "collapse" : "metismenu";
        }
    };

    const minisidebarMouseOver = () => {
        dispatch(setMiniSidebarMenuOn(false));
        dispatch(setMiniHover(true));
    };

    const minisidebarMouseOut = () => {
        dispatch(setMiniSidebarMenuOn(true));
        dispatch(setMiniHover(false));
    };
    useEffect(() => {
        const getLitext = document.querySelectorAll("li");
        getLitext.forEach(function (el) {
            if (
                el.innerText === "Main" ||
                el.innerText === "App" ||
                el.innerText === "UI Elements" ||
                el.innerText === "Extra"
            ) {
                el.className = "header";
            }
        });
    }, []);

    if (document.getElementById("left-sidebar") && miniSidebar) {
        document
            .getElementById("left-sidebar")
            .addEventListener("mouseover", minisidebarMouseOver);
    }
    if (document.getElementById("left-sidebar") && miniHover) {
        document
            .getElementById("left-sidebar")
            .addEventListener("mouseout", minisidebarMouseOut);
    }

    return (
        <>
            <div
                id="left-sidebar"
                className={`sidebar${miniSideMenuOn ? " mini_sidebar_on" : ""}`}
            >
                <div className="navbar-brand">
                    <Link to="/">
                        <img
                            src={require("./logo-ir1.png")}
                            width="110"
                            height="80"
                            className="img-fluid "
                            alt="Oculux logo"
                        />
                    </Link>
                    <button
                        type="button"
                        className="btn-toggle-offcanvas btn btn-sm float-right"
                        onClick={() => dispatch(setOffcanvas(!offcanvas))}
                    >
                        <i className="lnr lnr-menu icon-close"></i>
                    </button>
                </div>
                <div className="sidebar-scroll">
                    <div className="user-account d-flex ">
                        <div className="user_div"></div>
                        <div className="dropdown">
                            <span>خوش آمدید</span>
                            <br />
                            
                                
                                    {/*{localStorage.getItem("userInfo") != null || localStorage.getItem("userInfo") !== 'undefined'*/}
                                    {/*    ? JSON.parse(localStorage.getItem("userInfo"))?.fullname*/}
                                    {/*    : ""}*/}
                                

                                
                           
                            <ul className="dropdown-menu dropdown-menu-right account vivify flipInY"></ul>
                        </div>
                    </div>
                    <nav id="left-sidebar-nav" className="sidebar-nav">
                        <MetisMenu
                            content={JSON.parse(localStorage.getItem("menu")) || menuList}
                            noBuiltInClassNames={true}
                            classNameItemActive="active"
                            classNameContainer={(e) => toggleSubMenu(e)}
                            classNameContainerVisible="in"
                            iconNamePrefix=""
                            LinkComponent={(e) => {
                                return <DefaultLink itemProps={e} />;
                            }}
                        />
                    </nav>
                </div>
            </div>
        </>
    );
};

export default Menu;
