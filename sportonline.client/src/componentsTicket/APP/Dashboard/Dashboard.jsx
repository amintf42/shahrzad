import moment from "moment-jalaali";
import DashboardHeader from "./DashboardHeader";
import { useEffect, useState } from "react";
import { showMessage } from "../service/utilitys";
import { Box, Card, CardContent, Grid, Typography, styled } from "@mui/material";
import { fetchTodaySessions, fetchAthleteReport } from "./DashboardFunctions";
import TodaySessionsTable from "./TodaySessionsTable";
import SalesCards from "./SalesCards";

const Dashboard = () => {
  const [userInfo, setUserinfo] = useState({});
  const [persianDate, setPersianDate] = useState("");
  const [calendarSource, setCalendarSource] = useState([]);
  const [athleteReport, setAthleteReport] = useState([]);
  const [result, setResult] = useState(null);

  const getUserInfo = async () => {
    const storedUserInfo = localStorage.getItem("userInfo");
    if (storedUserInfo) {
      const user = JSON.parse(storedUserInfo);
      setUserinfo(user);
    } else {
      showMessage(2, "اطلاعات کاربر یافت نشد. لطفا مجددا وارد شوید.");
      console.warn("userInfo not found in localStorage");
    }
  };

  const fetchTodaySessionsResult = async () => {
    const { result } = await fetchTodaySessions();
    if (result) {
      setResult(result);
      if (result.list) {
        setCalendarSource(result.list);
      }
    }
  };

  const fetchAthleteResult = async () => {
    const result = await fetchAthleteReport();
    if (result) {
      setAthleteReport(result);
    }
  };

  useEffect(() => {
    getUserInfo();
    const today = moment();
    const persianDate = today.format("jYYYY/jMM/jDD");
    setPersianDate(persianDate);
    fetchTodaySessionsResult();
    fetchAthleteResult();
  }, []);

  const StyledCard = styled(Card)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    height: "100%",
    borderRadius: "16px",
    boxShadow: 'none',
    backgroundColor: '#fff'
  }));

  return (
    <div className="container-fluid" style={{ marginTop: '2rem' }}>
      <Box sx={{ width: '100%' }}>
        <DashboardHeader userInfo={userInfo} persianDate={persianDate} athleteReport={athleteReport} />

        <div className="row clearfix mt-4">
          <div className="col-lg-9 col-md-9">
            <StyledCard>
              <CardContent>
                <Typography
                  variant="h6"
                  component="h6"
                  mb={2}
                  sx={{ fontFamily: "vazir" }}
                >
                  جلسات امروز
                </Typography>
                {calendarSource && calendarSource.length > 0 ?
                  <TodaySessionsTable result={result} calendarSource={calendarSource} /> : <div>        برنامه‌ای برای امروز وجود ندارد
                  </div>
                }
              </CardContent>
            </StyledCard>
          </div>

          <div className="col-lg-3 col-md-3">
            <SalesCards />
          </div>
        </div>
      </Box>
    </div>
  );
};

export default Dashboard;
