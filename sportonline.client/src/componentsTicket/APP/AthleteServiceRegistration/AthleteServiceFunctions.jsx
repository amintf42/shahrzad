import axios from "axios";
import {getUrl, getToken, showMessage} from "../service/utilitys";

export async function GetPage() {
  try {
    const titleResponse = await axios.get(getUrl(`AthleteService/GetPageTitle`), {
      headers: {Authorization: getToken()},
    });

    const statusResponse = await axios.get(getUrl(`AthleteService/CheckMonthStatus`), {
      headers: {Authorization: getToken()},
    });
    const message = titleResponse.data.message;
    const status = statusResponse.data.message;
    return {message, status};
  } catch {
    return {message: "", status: ""};
  }
}

export async function DiscountChange(data) {
  try {
    const response = await axios.post(getUrl(`AthleteService/DiscountChange`), data, {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const type = response.data.type;
    const result = response.data.result;

    return {type, result};
  } catch (error) {
    console.error("خطا در دریافت تخفیف:", error);
    showMessage("error", "خطایی در دریافت تخفیف رخ داده است. لطفا دوباره تلاش کنید.");
    return {type: null, result: null};
  }
}

export async function ServiceChange(serviceId) {
  try {
    const response = await axios.get(getUrl(`AthleteService/ServiceChange?serviceId=${serviceId}`), {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const resultRes = response.data.result;
    const data = {
      price: resultRes.price,
      serviceId: resultRes.serviceId,
      totalPrice: resultRes.totalPrice,
      payablePrice: resultRes.payablePrice,
      discountPrice: resultRes.discountPrice,
      remainingCapacity: resultRes.remainingCapacity,
      discountPercentage: resultRes.discountPercentage,
    };

    const result = data;

    return {result};
  } catch (error) {
    console.error("خطا در دریافت تعرفه کلاس:", error);
    showMessage("error", "خطایی در دریافت تعرفه کلاس رخ داده است. لطفا دوباره تلاش کنید.");
    return {type: null, result: null};
  }
}

export async function ProgramModelData(serviceId) {
  try {
    const response = await axios.get(getUrl(`AthleteService/ProgramGrid?serviceId=${serviceId}`), {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const programResult = response.data.result;

    return {programResult};
  } catch (error) {
    console.error("خطا در دریافت برنامه کلاس:", error);
    showMessage("error", "خطایی در دریافت برنامه کلاس رخ داده است. لطفا دوباره تلاش کنید.");
    return {type: null, result: null};
  }
}

export async function InsertItem(data, navigate) {
  try {
    const response = await axios.post(getUrl(`AthleteService/PayCheck`), data, {
      headers: {Authorization: getToken()},
    });
    if (response.data.code == 110) {
      return response.data.result.map((i) => showMessage(3, i));
    }
    const type = response.data.type;
    if (type == 0) {
      const id = response.data.result?.result.id;
      return {type, id};
    } else {
      if (response.data.result) {
        showMessage(response.data.type, response.data.message);
        const data = {
          paidPrice: response.data.result?.paidPrice,
          paymentList: response.data.result?.paymentList,
          payablePrice: response.data.result?.payablePrice,
          usedCredit: response.data.result?.usedCredit,
        };
        const result = data;
        return {result};
      }
    }
  } catch (error) {
    console.error("خطا در ثبت نام کلاس:", error);
    showMessage("error", "خطایی در ثبت نام کلاس رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}
