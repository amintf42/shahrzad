import React from "react";
import MainSlider from "./Slider";
import { Card, Col, Container, Row } from "react-bootstrap";
import CardContainer from "./CardContainer";
import Header from "./Header";
import Footer from "./Footer";
import HeaderSection from "./HeaderSection";
//import HeaderSection from './HeaderSection';

function Layout(props) {
    return (
        <div
            style={{
                backgroundColor: "white",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <div className="desktop-table-container" style={{ marginBottom:"5%" }}>
                <Header />
            </div>
            <>{props.children}</>
        </div>
    );
}

export default Layout;
