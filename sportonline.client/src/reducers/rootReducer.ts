import { combineReducers } from "redux";
import settings from "./settings";
import user from "../componentsTicket/Authentication/slices/loginSlice";
import pickerReducer from "../componentsTicket/APP/picker/pickerSlice";

export default combineReducers({
  settings,
  user,
  pickerReducer,
});
