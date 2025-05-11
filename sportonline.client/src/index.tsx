import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppSportOnline from "./AppSportOnline";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store";
import AppTicket from "./AppTicket";
const rootElement = document.getElementById("root") as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <Provider store={store}>
    <BrowserRouter>
      <AppSportOnline />
    </BrowserRouter>
    <AppTicket />
  </Provider>
);
