import axios from "axios";
// import QRCode from "qrcode.react";
import { QRCodeSVG } from "qrcode.react";

import { getUrl } from "../picker/utils";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getToken } from "../../../frameworkTicket/utility";
const AthleteServicePrint = () => {
  const [data, setData] = useState({});
  const { id } = useParams();

  const getAthleteServicePrint = async () => {
    try {
      axios
        .get(
          getUrl(`AthleteService/AthleteServicePrint?personServiceId=${id}`),
          {
            headers: { Authorization: getToken() },
          }
        )
        .then((res) => {
          setData(res.data.result);
        });
    } catch (error) {}
  };

  useEffect(() => {
    getAthleteServicePrint();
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
              <div>رسید ثبت نام کلاس</div>
            </div>
          </div>

          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              شماره قبض
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.serialnumber}
            </div>
          </div>

          <div className="row ">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              هنرجو
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.fullName}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              جنسیت
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.gender}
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
              سطح
            </div>
            <div
              className="col-8"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.courseLevel}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              مربی
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.coachFullName}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              قیمت
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.price}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              تاریخ شروع
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.serviceTime}
            </div>
          </div>

          <div className="row">
            <div
              className="col-4 "
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              تخفیف عمومی
            </div>
            <div
              className="col-8 "
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              {data?.discountPrice}
            </div>
          </div>

          <div className="row ">
            <div
              className="col-4 py-4"
              style={{ border: "1px solid #999", textAlign: "left" }}
            >
              مبلغ پرداختی
            </div>
            <div
              className="col-8 py-4"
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
              className="col-12"
              style={{ border: "1px solid #999", textAlign: "right" }}
            >
              <p>** توجه: </p>
              <p>- پس از شروع سانس، وجه پرداختی عودت داده نمی شود.</p>
              <p> - از آوردن اشیاء قیمتی خودداری فرمایید.</p> - مسئولیت عواقب
              احتمالی بر عهده مشتری می باشد.
              <div className="col-12 my-1" style={{ textAlign: "left" }}>
                تهیه شده توسط {data?.user}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthleteServicePrint;
