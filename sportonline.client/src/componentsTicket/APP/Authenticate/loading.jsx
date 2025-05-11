import axios from "axios";
import { useEffect } from 'react';
import { Spinner } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MenuAction } from "../../../actions/settingsAction";
import { getUrl, getToken, showMessage } from "../service/utilitys";

const Loading = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getUserInfoData = async () => {
    try {
      const res = await axios.get(getUrl("SaleDashboard/GetUserInformation"), {
        headers: { Authorization: getToken() },
      });

      if (res.data.type === 0) {
        localStorage.setItem("userInfo", JSON.stringify(res.data.result));
        localStorage.setItem("isAuthenticated", JSON.stringify(true));
        return res.data.result;
      } else {
        showMessage(res.data.type, "خطا در دریافت اطلاعات کاربر");
        console.error("Failed to fetch user info");
        return null;
      }
    } catch (error) {
      console.error("Error fetching user info:", error);
      return null;
    }
  };

  const menuAsync = async () => {
    const { data } = await axios.get(getUrl("SaleDashboard/GetUserSiteMaps"), {
      headers: { Authorization: getToken() },
    });
    if (data.code == 200) {
      const dynamicMenu = data.result
        ?.filter((item) => {
          return item.parentId === 72 && item.isAccessible && item.isInMenu;
        })
        .map((item, index) => {
          return {
            id: Math.floor(Math.random() * 10000),
            icon: "icon-book-open",
            label: item.title,
            to: "/",
            content: data.result
              .filter((data) => {
                return data.parentId === item.id;
              })
              .map((element) => {
                return {
                  id: Math.floor(Math.random() * 12000),
                  label: element.title,
                  to: `${element.physicalPath}`,
                };
              }),
          };
        });
      const dashboard = {
        id: 11,
        icon: "icon-speedometer",
        label: "داشبورد",
        to: "/",
      };
      if (data) {
        dynamicMenu.unshift(dashboard);
      }
      dispatch(MenuAction(dynamicMenu));
      localStorage.setItem("menu", JSON.stringify(dynamicMenu));
    }
  };

  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const state = urlParams.get('state');

      if (code) {
        try {
          const response = await axios.get(getUrl(`SaleAuthenticate/SaleGetToken?state=${state}&code=${code}`));
          if (response.data.type === 0) {
            localStorage.setItem('token', response.data.result);

            await getUserInfoData();
            await menuAsync();

            const redirectUrl = localStorage.getItem('redirectUrl') || '/';
            localStorage.removeItem('redirectUrl');
            navigate(redirectUrl);
          }
          else {
            showMessage(2, "خطا در دریافت توکن");
          }
        } catch (error) {
          console.error('Error getting token:', error);
          showMessage(2, "خطا در دریافت اطلاعات کاربر");

          navigate('/login');
        }
      } else {
        navigate('/login');
      }
    };

    handleCallback();
  }, [navigate]);

  return <Spinner
    as="span"
    size="sm"
    role="status"
    animation="border"
    aria-hidden="true"
  />;
};

export default Loading;
