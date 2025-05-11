import axios from "axios";
import {getUrl, getToken, showMessage} from "../service/utilitys";

export async function GetPage() {
  try {
    const titleResponse = await axios.get(getUrl(`TicketSale/GetPageTitle`), {
      headers: {Authorization: getToken()},
    });
    const message = titleResponse.data.message;
    return {message};
  } catch {
    return {message: ""};
  }
}

export async function TicketCountChange(ticketCount, sessionId) {
  try {
    const response = await axios.get(getUrl(`TicketSale/TicketCountChange?ticketCount=${ticketCount}&sessionId=${sessionId}`), {
      headers: {Authorization: getToken()},
    });
    if (response.data.type !== 0) {
      showMessage(response.data.type, response.data.message);
    }

    const result = response.data.result;
    return {result};
  } catch (error) {
    console.error("خطا:", error);
    showMessage("error", "خطایی رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}

export async function DiscountChange(data) {
  try {
    const response = await axios.post(getUrl(`TicketSale/DiscountChange`), data, {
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

export async function InsertItem(data) {
  try {
    const response = await axios.post(getUrl(`TicketSale/PayCheck`), data, {
      headers: {Authorization: getToken()},
    });

    const type = response.data.code;
    if (response.data.code == 220 || response.data.code == 200) showMessage(0, response.data.message);
    if (response.data.code == 400) showMessage(2, response.data.message);
    if (type == 200) {
      const id = response.data.result?.result.id;
      return {type, id};
    } else {
      if (response.data.result) {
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
    console.error("خطا در خرید بلیط:", error);
    showMessage("error", "خطایی در خرید بلیط رخ داده است. لطفا دوباره تلاش کنید.");
    return {result: null};
  }
}
