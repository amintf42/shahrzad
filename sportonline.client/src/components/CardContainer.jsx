import React, { useState, useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import "react-loading-skeleton/dist/skeleton.css";
import "./cards.css";
import SearchGyms from "./SearchGyms";
import GymLittle from "./GymLittle";
import { Spin } from "antd";
import { Button } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";

function CardContainer() {
    const { list, loading, error } = useSelector((state) => state.complex);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const displayedItems = useMemo(() => {
        return list;
    }, [list]);

    return (
        <div className="card-container">
            <div className="card-header">
                <div className="header-content">
                    {screenWidth <= 500 ? (
                        <h4 className="header-title-mobile">
                            <FontAwesomeIcon className="header-icon" icon={solid.faArrowRight} />
                            انتخاب آدرس
                        </h4>
                    ) : (
                        <h3 className="header-title">خرید بلیت مجموعه ورزشی</h3>
                    )}

                </div>
                <SearchGyms />
            </div>
            <div className="card-list-container">
                <div className="card-list">
                    {loading ? (
                        <div className="loading-container">
                            <Spin size="large" />
                        </div>
                    ) : (
                        <>
                            {!error ? (
                                <>
                                    {displayedItems.map((l) => (
                                        <GymLittle
                                            key={l.id}
                                            address={l?.address}
                                            id={l?.id}
                                            title={l?.title}
                                            type={l?.complexType}
                                        />
                                    ))}
                                </>
                            ) : (
                                <div className="error-container">
                                    <h4>موردی یافت نشد</h4>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CardContainer;