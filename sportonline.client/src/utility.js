//import configData from '../config.json';
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { DateObject } from "react-multi-date-picker";

//import { getPickerUrl, getUrl, getPersianDate, makeCamelCase } from "./utility";
const user = localStorage.getItem("user");

// process.env.NODE_ENV === 'development' ? process.env.REACT_APP_DEV_MODE : process.env.REACT_APP_PRO_MODE
export const getUrl = function (apiName, actionName, actionParams) {
  console.log(process.env);
  return (
    configData.API_URL +
    "/" +
    apiName +
    "/" +
    actionName +
    (actionParams === undefined ||
    actionParams == null ||
    actionParams.length <= 0
      ? ""
      : "/" + actionParams)
  );
};
//export const getPickerUrl = function (actionName, actionParams) {
//    return (
//        configData.API_URL +
//        '/Picker/' +
//        actionName +
//        (actionParams === undefined || actionParams == null || actionParams.length <= 0
//            ? ''
//            : actionParams)
//    );
//};

export const makeCamelCase = function (text) {
  return text?.substr(0, 1).toLowerCase() + text?.substr(1);
};
export const getToken = function () {
  if (typeof user !== "undefined" && user !== null) {
    return JSON.parse(localStorage.getItem("user")).token;
  }
};

export const getUserName = function () {
  if (typeof user !== "undefined" && user !== null) {
    return JSON.parse(localStorage.getItem("user")).userName;
  }
};
export const getFullName = function () {
  if (typeof user !== "undefined" && user !== null) {
    return JSON.parse(localStorage.getItem("user")).fullName;
  }
};
export const getPersianDate = function (value, format = "dddd DD MMMM YYYY") {
  var date = new Date(value);
  if (date instanceof Date && !isNaN(date) && date.getFullYear() > 1900)
    return new DateObject(date).convert(persian, persian_fa).format(format);
};
