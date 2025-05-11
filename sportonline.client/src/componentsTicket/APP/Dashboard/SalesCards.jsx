import { Box, Button, Card, CardContent, Typography, styled } from "@mui/material";
import { FaDumbbell, FaGamepad, FaBuilding } from "react-icons/fa";
import { totalSaleReportData } from "./DashboardFunctions";
import { useEffect, useState, useCallback } from "react";

const StyledCard = styled(Card)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  borderRadius: "16px",
  boxShadow: 'none',
  backgroundColor: '#fff'
}));

const SalesCard = ({ icon, title, count, amount, bgcolor }) => (
  <Box sx={{
    minHeight: 100,
    bgcolor: bgcolor,
    borderRadius: 2,
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    color: 'black',
    fontFamily: 'vazir',
    fontSize: '1.2rem',
    p: 2,
    flexDirection: 'column',
    flex: 1,
    transition: 'all 0.3s ease',
    '&:hover': {
      backdropFilter: 'blur(10px)',
      backgroundColor: `rgba(${bgcolor}, 0.7)`,
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      border: '1px solid rgba(255, 255, 255, 0.18)'
    }
  }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
      {icon}
      <Typography sx={{ fontSize: '1.2rem', fontFamily: 'vazir' }}>
        {title}
      </Typography>
    </Box>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.9rem', mb: 1.5 }}>
      <Typography sx={{ fontFamily: 'vazir' }}>تعداد</Typography>
      <Typography sx={{ fontWeight: 'bold', fontFamily: 'vazir' }}>
        {(count || 0).toLocaleString("fa-IR")}
      </Typography>
    </Box>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.9rem' }}>
      <Typography sx={{ fontFamily: 'vazir' }}>درآمد</Typography>
      <Typography sx={{ fontWeight: 'bold', fontFamily: 'vazir' }}>
        {(amount || 0).toLocaleString("fa-IR")} ریال
      </Typography>
    </Box>
  </Box>
);

const SalesCards = () => {
  const [timeRange, setTimeRange] = useState("today");
  const [salesData, setSalesData] = useState({
    educational: { count: 0, payAmount: 0 },
    recreational: { count: 0, payAmount: 0 },
    placeRental: { count: 0, payAmount: 0 }
  });

  const timeRanges = [
    { value: "today", label: "امروز" },
    { value: "week", label: "هفته" },
    { value: "month", label: "ماه" },
    { value: "year", label: "سال" }
  ];

  const salesCards = [
    {
      id: "educational",
      title: "فروش آموزشی",
      icon: <FaDumbbell size={20} />,
      bgcolor: "#cae9ff",
      data: salesData.educational
    },
    {
      id: "recreational",
      title: "فروش تفریحی",
      icon: <FaGamepad size={20} />,
      bgcolor: "#5fa8d3",
      data: salesData.recreational
    },
    {
      id: "placeRental",
      title: "اجاره سالن",
      icon: <FaBuilding size={20} />,
      bgcolor: "#bee9e8",
      data: salesData.placeRental
    }
  ];

  const totalSaleReport = useCallback(async (range) => {
    try {
      const data = await totalSaleReportData({
        timeRange: range,
        locationId: null
      });

      if (!data || !Array.isArray(data)) {
        setSalesData({
          educational: { count: 0, payAmount: 0 },
          recreational: { count: 0, payAmount: 0 },
          placeRental: { count: 0, payAmount: 0 }
        });
        return;
      }

      setSalesData({
        educational: data?.find((item) => item.id === 8) || { count: 0, payAmount: 0 },
        recreational: data?.find((item) => item.id === 9) || { count: 0, payAmount: 0 },
        placeRental: data?.find((item) => item.id === 10) || { count: 0, payAmount: 0 }
      });
    } catch (error) {
      console.error("Error in totalSaleReport:", error);
      setSalesData({
        educational: { count: 0, payAmount: 0 },
        recreational: { count: 0, payAmount: 0 },
        placeRental: { count: 0, payAmount: 0 }
      });
    }
  }, []);

  useEffect(() => {
    totalSaleReport(timeRange);
  }, [timeRange, totalSaleReport]);

  return (
    <StyledCard>
      <CardContent>
        <Box sx={{
          mb: 1,
          display: "flex",
          justifyContent: "flex-start",
          gap: 2,
          overflowX: "auto",
          whiteSpace: "nowrap",
          "&::-webkit-scrollbar": {
            height: "6px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#f1f1f1",
            borderRadius: "8px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#888",
            borderRadius: "8px",
            "&:hover": {
              background: "#555",
            },
          },
          pb: 1
        }}>
          {timeRanges.map((range) => (
            <Button
              key={range.value}
              sx={{ borderRadius: "12px", bgcolor: "white", fontFamily: "vazir", boxShadow: 'none', color: "black" }}
              variant={timeRange === range.value ? "outlined" : "contained"}
              onClick={() => setTimeRange(range.value)}
            >
              {range.label}
            </Button>
          ))}
        </Box>

        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          mt: 3,
          px: 3
        }}>
          {salesCards.map((card) => (
            <SalesCard
              key={card.id}
              icon={card.icon}
              title={card.title}
              count={card.data.count}
              amount={card.data.payAmount}
              bgcolor={card.bgcolor}
            />
          ))}
        </Box>
      </CardContent>
    </StyledCard>
  );
};

export default SalesCards; 