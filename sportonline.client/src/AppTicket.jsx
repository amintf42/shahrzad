import "./App.css";
import ProtectedTicket from "./ProtectedTicket";
import { useSelector } from "react-redux";
import Layout from "./componentsTicket/Shared/Layout";
import Login from "./componentsTicket/Authentication/login";
import Loading from "./componentsTicket/APP/Authenticate/loading";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const AppTicket = () => {
  const {
    themeColor,
    fontStyle,
    lightVersion,
    RtlVersion,
    offcanvas,
    miniSidebar,
    horizontalMenu,
    miniHover,
  } = useSelector((state) => state.settings);

  document.getElementsByTagName(
    "body"
  )[0].className = `${themeColor} ${fontStyle}${
    lightVersion ? " light_version" : ""
  }${RtlVersion ? " rtl" : ""}${offcanvas ? " offcanvas-active" : ""}${
    horizontalMenu ? " h-menu" : ""
  }${miniSidebar ? " mini_sidebar" : ""}${miniHover ? " mini_hover" : ""}`;

  return (
    <div
      ref={(leftSidebar) => {
        leftSidebar = leftSidebar;
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/loading" element={<Loading />} />
          <Route
            path="*"
            element={
              <ProtectedTicket>
                <Layout />
              </ProtectedTicket>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default AppTicket;
