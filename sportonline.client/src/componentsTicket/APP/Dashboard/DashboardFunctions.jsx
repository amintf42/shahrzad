import axios from "axios";
import {getUrl, getToken, showMessage} from "../service/utilitys";

export async function fetchTodaySessions() {
  try {
    const response = await axios.get(getUrl(`SaleDashboard/FetchTodaySessions`), {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const result = response.data.result;
    return {result};
  } catch (error) {
    console.error("خطا در دریافت جلسات امروز :", error);
    showMessage("error", "خطایی در دریافت  جلسات امروز رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}

export const totalSaleReportData = async (data) => {
  try {
      const input = {
          timeRange: data?.timeRange,
          locationId: null,
      };
      const res = await axios.post(getUrl("Dashboard/TotalSaleReport"), input, {
          headers: { Authorization: getToken() },
      });

      if (res.data.type !== 0) {
          showMessage(res.data.type, res.data.message);
      }
      return res.data.result;
  } catch (error) {
      console.error("Error fetching total sale report:", error);
      return null;
  }
};

export const fetchAthleteReport = async (data) => {
  try {
      const input = {
          timeRange: data?.timeRange,
          locationId: null,
      };
      const res = await axios.post(getUrl("Dashboard/AthleteReport"), input, {
          headers: { Authorization: getToken() },
      });

      if (res.data.type !== 0) {
          showMessage(res.data.type, res.data.message);
      }
      return res.data.result;
  } catch (error) {
      console.error("Error fetching total sale report:", error);
      return null;
  }
};