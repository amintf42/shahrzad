import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateFilters } from "../APP/slice/filtersSlice";
import { apiCall, getComplexByFilter } from "../APP/Api/services";
import { Button, Tooltip } from "@mui/material";
import { Close } from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons"; // Import search icon

const genders = ["آقایان", "بانوان"];
const regions = [
    "منطقه 1",
    "منطقه 2",
    "منطقه 3",
    "منطقه 4",
    "منطقه 5",
    "منطقه 6",
    "منطقه 7",
    "منطقه 8",
    "منطقه 9",
    "منطقه 10",
    "منطقه 11",
    "منطقه 12",
    "منطقه 13",
    "منطقه 14",
    "منطقه 15",
    "منطقه 16",
    "منطقه 17",
    "منطقه 18",
    "منطقه 19",
    "منطقه 20",
    "منطقه 21",
    "منطقه 22",
];
const assets = ["با بوفه", "با پارکینگ"];

const types = [...genders, ...assets, ...regions];
let timeout;

export default function SearchGyms() {
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);
    const filters = useSelector((state) => state.filters);
    const dispatch = useDispatch();
    const searchRef = useRef();
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [searchValue, setSearchValue] = useState("");

    useEffect(() => {
        let array_temp = [];
        filters?.gender?.forEach((g) => {
            array_temp.push(g);
        });
        filters?.assetType?.forEach((a) => {
            if (a == 216) {
                array_temp.push("با بوفه");
            } else {
                array_temp.push("با پارکینگ");
            }
        });
        filters?.complexType?.forEach((a) => {
            array_temp.push(a);
        });
        array_temp.push(`منطقه ${filters.region}`);
        setSearchValue(filters.complexTitle);
        setSelectedTypes(array_temp);
    }, [filters]);

    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                margin: "15px",
            }}
        >
            {screenWidth <= 500 && (
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        position: "relative",
                    }}
                    className="search-box"
                >
                    <input
                        value={searchValue}
                        ref={searchRef}
                        style={{
                            width: "100%",
                            fontFamily: "IRANSansXFaNum",
                            marginTop: "10px",
                            outline: "none",
                            border: "1px solid lightgray",
                            borderRadius: "10px",
                            height: "45px",
                            paddingRight: "35px",
                        }}
                        onChange={(e) => {
                            clearTimeout(timeout);
                            setSearchValue(e.target.value);
                            timeout = setTimeout(() => {
                                dispatch(
                                    updateFilters({ ...filters, complexTitle: e.target.value })
                                );
                                dispatch(
                                    getComplexByFilter({
                                        ...filters,
                                        complexTitle: e.target.value,
                                    })
                                );
                            }, 700);
                        }}
                    />
                    <FontAwesomeIcon
                        icon={faSearch}
                        style={{
                            color: "#7E7E7E",
                            width: "22px",
                            position: "absolute",
                            right: "10px",
                            top: "21px",
                        }}
                    />

                </div>
            )}
            <div
                className="badges-container"
                style={{
                    color: "rgb(43, 43, 43)",
                    display: "flex",
                    alignItems: "center",
                    overflow: "auto",
                    marginTop: screenWidth <= 500 ? "0" : "35px",
                    padding: "5px",
                }}
            >
                <Tooltip title="حذف فیلترها">
                    <button
                        onClick={() => {
                            dispatch(
                                updateFilters({
                                    gender: [],
                                    complexType: [],
                                    assetType: [],
                                    region: 0,
                                    complexTitle: "",
                                    isShowingRegions: false,
                                })
                            );
                            dispatch(apiCall());
                        }}
                        className="badge"
                        style={{
                            padding: "0 18px",
                            backgroundColor: "white",
                            height: "40px",
                            fontSize: "13px",
                            transition: "0.3s ease-in-out",

                            fontFamily: "IRANSansXFaNum",
                        }}
                        variant="outlined"
                    >
                        همه
                    </button>
                </Tooltip>

                {types
                    ?.filter((t) => {
                        if (t === "آقایان" && selectedTypes.includes("بانوان"))
                            return false;
                        if (t === "بانوان" && selectedTypes.includes("آقایان"))
                            return false;
                        return true;
                    })
                    ?.map((t, i) => (
                        <div
                            style={{
                                padding: "0 18px",
                                backgroundColor: "white",
                                height: "40px",
                                fontSize: "13px",
                                transition: "0.3s ease-in-out",
                                display:
                                    regions?.includes(t) &&
                                        !filters?.isShowingRegions
                                        ? "none"
                                        : "flex",
                                fontFamily: "IRANSansXFaNum",
                            }}
                            key={i}
                            className={
                                selectedTypes.includes(t)
                                    ? "badge-selected"
                                    : "badge"
                            }
                            onClick={() => {
                                if (!selectedTypes?.includes(t)) {
                                    if (regions?.includes(t)) {
                                        dispatch(
                                            updateFilters({
                                                ...filters,
                                                region: Number(t?.split(" ")[1]),
                                            })
                                        );
                                        dispatch(
                                            getComplexByFilter({
                                                ...filters,
                                                region: Number(t?.split(" ")[1]),
                                            })
                                        );
                                    }

                                    if (genders?.includes(t)) {
                                        dispatch(
                                            updateFilters({
                                                ...filters,
                                                gender: [...filters?.gender, t],
                                            })
                                        );
                                        dispatch(
                                            getComplexByFilter({
                                                ...filters,
                                                gender: [...filters?.gender, t],
                                            })
                                        );
                                    }

                                    if (assets?.includes(t)) {
                                        dispatch(
                                            updateFilters({
                                                ...filters,
                                                assetType: [
                                                    ...filters?.assetType,
                                                    t == "با بوفه" ? 216 : 217,
                                                ],
                                            })
                                        );
                                        dispatch(
                                            getComplexByFilter({
                                                ...filters,
                                                assetType: [
                                                    ...filters?.assetType,
                                                    t == "با بوفه" ? 216 : 217,
                                                ],
                                            })
                                        );
                                    }
                                } else {
                                    if (regions?.includes(t)) {
                                        dispatch(
                                            updateFilters({ ...filters, region: null })
                                        );
                                        dispatch(
                                            getComplexByFilter({ ...filters, region: null })
                                        );
                                    }
                                    if (genders?.includes(t)) {
                                        let lastGenders = [...filters?.gender];
                                        let ig = lastGenders?.findIndex(
                                            (g) => g == t
                                        );
                                        lastGenders?.splice(ig, 1);
                                        dispatch(
                                            updateFilters({
                                                ...filters,
                                                gender: lastGenders,
                                            })
                                        );
                                        dispatch(
                                            getComplexByFilter({
                                                ...filters,
                                                gender: lastGenders,
                                            })
                                        );
                                    }
                                    if (assets?.includes(t)) {
                                        let lastAssets = [...filters?.assetType];
                                        let ia = lastAssets?.findIndex((a) => {
                                            if (t == "با بوفه") {
                                                return a == 216;
                                            } else {
                                                return a == 217;
                                            }
                                        });
                                        lastAssets.splice(ia, 1);
                                        dispatch(
                                            updateFilters({
                                                ...filters,
                                                assetType: lastAssets,
                                            })
                                        );
                                        dispatch(
                                            getComplexByFilter({
                                                ...filters,
                                                assetType: lastAssets,
                                            })
                                        );
                                    }
                                }
                            }}
                        >
                            {t}
                        </div>
                    ))}
                {!filters?.isShowingRegions && (
                    <div
                        style={{
                            padding: "0 18px",
                            backgroundColor: "white",
                            fontFamily: "IRANSansXFaNum",
                            color: "rgb(43, 43, 43)",
                            fontSize: "13px",
                            height: "40px",
                        }}
                        onClick={() => {
                            dispatch(
                                updateFilters({ ...filters, isShowingRegions: true })
                            );
                        }}
                        className="badge"
                    >
                        نمایش منطقه‌ها
                    </div>
                )}
            </div>
            {screenWidth > 500 && (
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        position: "relative",
                    }}
                    className="search-box"
                >
                    <input
                        value={searchValue}
                        ref={searchRef}
                        style={{
                            width: "100%",
                            fontFamily: "IRANSansXFaNum",
                            marginTop: "10px",
                            outline: "none",
                            border: "1px solid lightgray",
                            borderRadius: "3px",
                            height: "45px",
                            paddingRight: "35px",
                        }}
                        onChange={(e) => {
                            clearTimeout(timeout);
                            setSearchValue(e.target.value);
                            timeout = setTimeout(() => {
                                dispatch(
                                    updateFilters({ ...filters, complexTitle: e.target.value })
                                );
                                dispatch(
                                    getComplexByFilter({
                                        ...filters,
                                        complexTitle: e.target.value,
                                    })
                                );
                            }, 700);
                        }}
                    />
                    <FontAwesomeIcon
                        icon={faSearch}
                        style={{
                            color: "7E7E7E",
                            width: "22px",
                            position: "absolute",
                            right: "10px",
                            top: "21px",
                        }}
                    />
                </div>
            )}
        </div>
    );
}