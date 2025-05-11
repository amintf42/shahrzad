import Menu from "./Menu";
import Header from "./Header";
import Rightbar from "./Rightbar";
import Megamenu from "./Megamenu";
// import RoutesData from "../Route";
// import RoutesData from "../Route";
import RoutesData from "../Route";
import Searchbar from "./Searchbar";
import ProtectedTicket from "../../ProtectedTicket";
import ThemeSetting from "./ThemeSetting";
import { Route, Routes } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <ThemeSetting />
      <div className="overlay" />
      <div id="wrapper">
        <Header />
        <Searchbar />
        <Megamenu />
        <Rightbar />
        <Menu />
        <div id="main-content">
          <ProtectedTicket>
            <Routes>
              {RoutesData.map(
                ({ path, component: Component, exact }, index) => (
                  <Route
                    key={index}
                    path={path}
                    exact={exact}
                    element={<Component />}
                  />
                )
              )}
            </Routes>
          </ProtectedTicket>
        </div>
      </div>
    </>
  );
};
export default Layout;
