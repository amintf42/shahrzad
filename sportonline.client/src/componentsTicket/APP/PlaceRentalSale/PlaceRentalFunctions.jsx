import axios from "axios";
import {getUrl, getToken, showMessage} from "../service/utilitys";

export async function getCalendarSource(placeId) {
  try {
    if (!placeId || placeId === 0) {
      showMessage("error", "لطفا  مکان را انتخاب کنید");
    }
    const response = await axios.get(getUrl(`PlaceRental/GetCalendarSource?PlaceId=${placeId}`), {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const result = response.data.result;
    return {result};
  } catch (error) {
    console.error("خطا در دریافت اجاره سالن:", error);
    showMessage("error", "خطایی در دریافت  اجاره سالن رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}

export async function GetContractNumber() {
  try {
    const response = await axios.get(getUrl(`PlaceRental/GetContractNumber`), {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const result = response.data.result;

    return {result};
  } catch (error) {
    console.error("خطا در دریافت شماره قرارداد:", error);
    showMessage("error", "خطایی در دریافت شماره قرارداد رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}

export async function CalculateContractPrice(data) {
  try {
    const response = await axios.post(getUrl(`PlaceRental/CalculateContractPrice`), data, {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const result = response.data.result;

    return {result};
  } catch (error) {
    console.error("خطا در دریافت شماره قرارداد:", error);
    showMessage("error", "خطایی در دریافت شماره قرارداد رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}

export async function insert(data) {
  try {
    if (!data.sessions || data.sessions.length === 0) {
      showMessage("error", "لطفا  سانس های مورد نظر خود را انتخاب کنید انتخاب کنید");
    }
    var result;
    var id = null;
    const response = await axios.post(getUrl(`PlaceRental/PayCheck`), data, {
      headers: {Authorization: getToken()},
    });
    if (response.data.type === 0) {
      result = response.data.type;
      id = response.data.result.result;
    } else {
      if (response.result) {
        const data = {
          paidPrice: response.data.result?.paidPrice,
          paymentList: response.data.result?.paymentList,
          payablePrice: response.data.result?.payablePrice,
          usedCredit: response.data.result?.usedCredit,
        };
        result = data;
      }
    }
    showMessage(response.data.type, response.data.message);
    return {result, id};
  } catch (error) {
    console.error("خطا در تایید و پرداخت:", error);
    showMessage("error", "خطایی در تایید و پرداخت اجاره سالن رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}

export async function GetContract(data) {
  try {
    const response = await axios.put(getUrl(`PlaceRental/GetContract`), data, {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const result = response.data.result;
    const type = response.data.type;
    return {result, type};
  } catch (error) {
    console.error("خطا در دریافت پیش نمایش  قرارداد:", error);
    showMessage("error", "خطایی در دریافت   پیش نمایش قرارداد رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null, type: null};
  }
}

export async function DiscountChange(data) {
  try {
    const response = await axios.post(getUrl(`PlaceRental/DiscountChange`), data, {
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
