import {Link} from "react-router-dom";
import React, { useState, useEffect } from "react";
const columns = [
    {
        dataField: "",
        text: "ردیف",
  
        headerStyle: {textAlign: "center", width: "3%"},
        style: {width: "3%", textAlign: "center"},
  
        formatter: (cell, row, rowIndex) => {
          return <strong>{rowIndex + 1}</strong>;
        },
      },
      {
        dataField: "courseTypeTitle",
        text: "نوع دوره ",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
      {
        dataField: "serviceTitle",
        text: "مکان",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
      {
        dataField: "fromDate",
        text: " ساعت شروع ",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
      {
        dataField: "toDate",
        text: "ساعت پایان",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
      {
        dataField: "price",
        text: " مبلغ",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
      {
        dataField: "remainingCapacity",
        text: " ظرفیت باقی مانده",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
      {
        dataField: "predictableCapacity",
        text: " ظرفیت فروخته شده",
        show: true,
  
        headerStyle: {textAlign: "center", width: "10%"},
        style: {width: "10%", textAlign: "center"},
      },
];

export default columns;
