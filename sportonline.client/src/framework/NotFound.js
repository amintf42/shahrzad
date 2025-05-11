import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";

export const NotFound = (props) => (
  <div className="text-center m-5">
    <h1>
      <FontAwesomeIcon icon={solid.faHandPaper} />
      آدرس وارد شده صحیح نیست
    </h1>
    <h3>لطفا با دقت آدرس را تصحیح نمایید</h3>
    <a href="/">جهت بازگشت به صفحه اصلی کلیک کنید</a>
  </div>
);
