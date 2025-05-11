import axios from "axios";
// import QRCode from "qrcode.react";
import { QRCodeSVG } from "qrcode.react";

import { getUrl } from "../picker/utils";
import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

const OpenDatedTicketPrint = () => {
  const [data, setData] = useState({});
  const { id } = useParams();
  const getTicketPrint = async () => {
    try {
      axios
        .get(getUrl(`OpenDatedTicketSale/TicketPrint?ticketId=${id}`))
        .then((res) => {
          setData(res.data.result);
        });
    } catch (error) {}
  };

  useEffect(() => {
    getTicketPrint();
  }, []);

  return (
    <div className="container" style={{ textAlign: "center", padding: "0" }}>
      <div
        className="card planned-task w-50 "
        style={{ border: "1px solid #999" }}
      >
        <div className="body">
          <div className="row" style={{ border: "1px solid #999" }}>
            <div className="col-12 my-4" style={{ textAlign: "center" }}>
              <div>
                <h4>سامانه یکپارچه بلیط الکترونیکی(سیب)</h4>
                <h5> این بلیط قابل استرداد و تعویض نمی باشد.</h5>
              </div>
              <h4>{data?.printDate}</h4>
              <h6>{data?.locationTitle}</h6>
            </div>
          </div>

          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              شماره بلیط
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.id}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              نام مجموعه
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.placeTitle}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              تعداد
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.ticketCount}
            </div>
          </div>
          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              فی
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.discountPrice}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              مبلغ
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.price}
            </div>
          </div>
          <div className="row ">
            <div
              className="col-4 py-5"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              مبلغ پرداختی
            </div>
            <div
              className="col-8 py-5"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.payablePrice?.map((item) => (
                <h5>{item}</h5>
              ))}
            </div>
          </div>
          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              سانس
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              <span>{data?.PlaceTitle}</span>
              <span>{data?.sanseTime}</span>
            </div>
          </div>

          <div className="row">
            <div
              style={{ width: "100%", marginTop: "15px", marginBottom: "15px" }}
            >
              <QRCodeSVG value={data?.id} size={180} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenDatedTicketPrint;
