import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppSportOnline from "./AppSportOnline";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store";
import AppTicket from "./AppTicket";
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <Provider store={store}>
    <BrowserRouter>
      <AppSportOnline />
    </BrowserRouter>
    <AppTicket />
  </Provider>
);
