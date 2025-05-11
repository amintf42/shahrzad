import axios from "axios";
// import QRCode from "qrcode.react";
import { QRCodeSVG } from "qrcode.react";

import { getUrl } from "../picker/utils";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const TicketPrint = () => {
  const [data, setData] = useState({});
  const { id } = useParams();

  const getTicketPrint = async () => {
    try {
      axios.get(getUrl(`TicketSale/TicketPrint?ticketId=${id}`)).then((res) => {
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
            <div className="col-4" style={{ textAlign: "left" }}>
              <img
                src={require("../../Shared/logoPrint.png")}
                width="110"
                height="80"
                className="img-fluid img-top"
                alt="Responsive image"
              />
            </div>
            <div className="col-8 my-4" style={{ textAlign: "center" }}>
              <div>
                <h4>سازمان ورزش شهرداری تهران</h4>
              </div>

              <h6>{data?.locationTitle}</h6>
            </div>
          </div>
          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              رشته
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.fieldTitle}
            </div>
          </div>
          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              قیمت واحد
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.price}
            </div>
          </div>{" "}
          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              سانس
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.ticketTime}
            </div>
          </div>
          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              تعداد کل بلیط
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
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              تخفیف عمومی
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.discountPercentage}
            </div>
          </div>
          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              ارگان
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.organizationTitle}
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
              تاریخ چاپ
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.printDate}
            </div>
          </div>
          <div className="row">
            <div
              style={{ width: "100%", marginTop: "15px", marginBottom: "15px" }}
            >
              <QRCodeSVG value={data?.id} size={180} />
            </div>
          </div>
          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              سریال بلیط
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.id}
            </div>
          </div>
          <div className="row">
            <div
              className="col-12"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              <p>** توجه: </p>
              <p>- پس از شروع سانس، وجه پرداختی عودت داده نمی شود</p>
              <p> - از آوردن اشیاء قیمتی خودداری فرمایید</p> - مسئولیت عواقب
              احتمالی بر عهده مشتری می باشد
              <div className="col-12 " style={{ textAlign: "left" }}>
                تهیه شده توسط مدیر سامانه
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketPrint;
