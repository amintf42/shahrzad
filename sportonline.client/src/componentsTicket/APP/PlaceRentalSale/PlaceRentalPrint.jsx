import axios from "axios";
import {getUrl} from "../picker/utils";
import {useParams} from "react-router-dom";
import React, {useEffect, useState} from "react";

const PlaceRentalPrint = () => {
  const [data, setData] = useState({});
  const {id} = useParams();
  const getTicketPrint = async () => {
    try {
      axios.get(getUrl(`PlaceRental/PlaceRentalPrint?placeRentalId=${id}`)).then((res) => {
        setData(res.data.result);
      });
    } catch (error) {}
  };

  useEffect(() => {
    getTicketPrint();
  }, []);

  return (
    <div className="container-fluid ">
      <div className="row-clearfix">
        <div className="col-12">
          {data && (
            <div className="card planned_task">
              <div className="header mt-5 mb-1">
                <h2 className=" text-secondary">توافق نامه </h2>
              </div>
              <div className="body">
                <div className="row ">
                  <div className="col-xl-12 col-md-12 col-sm-12">
                    <h4 className="text-center text-dark ">بسمه تعالی</h4>
                    <div className="text-dark " style={{fontSize: "20px", marginTop: "80px"}}>
                      این توافق نامه با شماره قرارداد &nbsp;<strong>{data.contractNumber}</strong>&nbsp; در تاریخ &nbsp;<strong>{data.contractDate}</strong> فی مابین سازمان ورزش شهرداری تهران به نمایندگی آقای / خانم &nbsp;<strong>{data.locationManager}</strong> &nbsp; مدیر مجموعه &nbsp;{" "}
                      <strong>{data.locationTitle}</strong> &nbsp; به نشانی &nbsp; <strong>{data.locationAddress}</strong>&nbsp; که اختصارا سازمان نامیده می شود از یکسو &nbsp;<strong>{data.personName}</strong> &nbsp; با سمت &nbsp;<strong>{data.post}</strong>&nbsp; به نشانی &nbsp;
                      <strong>{data.address}</strong>&nbsp; به شماره همراه:&nbsp;<strong>{data.cellPhone}</strong>&nbsp;و شماره ملی : &nbsp;<strong>{data.nationalCode}</strong> &nbsp;که در این قرارداد بهره بردار نامیده می شود از سوی دیگر طبق مقررات با شرایط زیر منعقد می گردد .
                    </div>

                    <div className="text-dark " style={{fontSize: "24px", marginTop: "40px"}}>
                      ماده 1 : موضوع توافقنامه
                    </div>

                    <div className="text-dark " style={{fontSize: "20px", marginTop: "15px"}}>
                      بهره برداری از <strong>{data.placeTitle} </strong>برای استفاده در رشته <strong>{data.FieldTitle} </strong> برای تعداد <strong>{data.capacity}</strong> نفر اسامی نفرات .استفاده کننده در موقع عقد قرارداد به مدیر مجموعه تسلیم میگردد
                    </div>

                    <div className="text-dark " style={{fontSize: "24px", marginTop: "40px"}}>
                      ماده 2 : مدت توافقنامه
                    </div>
                    <div className="text-dark " style={{fontSize: "20px", marginTop: "15px"}}>
                      از تاریخ : <strong>{data.fromDate} </strong> تا تاریخ :<strong> {data.toDate}</strong>
                    </div>
                    <div className="text-dark " style={{fontSize: "24px", marginTop: "40px"}}>
                      ماده 3 : مبلغ قرارداد
                    </div>

                    <div className="text-dark " style={{fontSize: "20px", marginTop: "15px"}}>
                      <div>
                        مبلغ اجاره <strong>{data.rentPrice} </strong> ریال می باشد که بهره بردار موظف است بابت <strong>{data.session}</strong> جلسه استفاده جمعا مبلغ <strong>{data.rentPrice}</strong> ریال است که به شرح ذیل پرداخت می شود.مبلغ <strong>{data.payAmount}</strong> ریال در تاریخ{" "}
                        <strong>{data.contractDate}</strong> به صورت <strong>{data.paymentTypeTitle}</strong>
                      </div>
                      <div>تبصره 1: شرایط بهره برداری از قرارداد منوط به پرداخت مبلغ اجاره می باشد در غیر این صورت قرارداد فسخ شده تلقی می گردد.</div>
                      <div>
                        تبصره 2 : طبق نامه شماره <strong>{data.letterNo} </strong> تا تاریخ <strong>{data.toDate}</strong> با درصد تخفیف <strong>{data.percentage}</strong>
                      </div>
                    </div>

                    <div className="text-dark " style={{fontSize: "24px", marginTop: "40px"}}>
                      ماده 4 : شرایط قرارداد
                    </div>

                    <div className="text-dark " style={{fontSize: "20px", marginTop: "30px"}}>
                      <div>
                        <span>1- </span>عدم حضور تیم در تاریخ و ساعت قید شده جهت استفاده از مکان قرارداد به هر علتی که باشد هیچگونه حقی برای تیم ایجاد نمیکند و بهره بردار موظف به پرداخت کامل مبلغ مذکور در ماده 3می باشد .
                      </div>
                      <div>
                        <span>2- </span> چنانچه اعضای تیم در تمرین عمدا یا سهوا خسارتی به مجموعه وارد آورند بهره بردار موظف به جبران خسارت وارده خواهد بود و سازمان حق جبران خود از طریق مختلف از جمله استفاده از چک های مال الاجاره و یا اسناد ضمانت حسن اجرای قرارداد را خواهد داشت .
                      </div>
                      <div>
                        <span>3- </span> اعضای تیم موظف به رعایت شئونات اخلاقی و اسلامی و ورزشی در زمان حضور در مجموعه می باشند .
                      </div>
                      <div>
                        <span>4- </span>بهره بردار مجاز به واگذاری کلی یا جزء موضوع توافقنامه به غیر نمی باشد در غیز اینصورت توافقنامه بلافاصله فسخ خواهد شد و بهره بردار هیچگونه حقی نسبت به مبلغ پرداخت شده ندارد . و مبلغ باقیمانده به عنوان خسارت عدم انجام تعهد به نفع سازمان ضبط می گردد .
                      </div>
                      <div>
                        <span>5- </span>مسئولیت نگهداری از اشیاء ، البسه و اموال ، وسایل نقلیه و اشیاء داخل آن بعهده بهره بردار می باشد و سازمان مسئولیتی در قبال اموال بهره برداران ندارد . بهره برداران حق هیچگونه ادعایی از بابت مفقود شدن اموال خود از سازمان و پرسنل مجموعه را ندارد .
                      </div>
                      <div>
                        <span>6- </span>بهره بردار موظف به تحت پوشش بیمه قرارداد ن اعضاء تیم در زمان استفاده در مقابل حوادث ورزشی می باشد و مجموعه هیچگونه مسئولیتی در قبال مصدومیت و حوادث پیش آمده برای اعضاء تیم ندارد .
                      </div>
                      <div>
                        <span>7- </span>بهره بردار با اطلاع کامل از موقعیت موضوع قرارداد و رویت آن اقدام به بهره برداری نموده و هرگونه اعتراض نسبت به امکانات مجموعه و یا کمبودهای آن مورد قبول نمی باشد و با آگاهی کامل نسبت به بهره برداری اقدام نموده است و میبایست آنرا به اطلاع سایر اعضای تیم نیز
                        برساند .
                      </div>
                      <div>
                        <span>8- </span>بهره بردار موظف است یک فقره سفته به مبلغ ................................. ریال بابت ضمانت حسن اجرای قرارداد به نماینده سازمان تحویل نماید .
                      </div>
                      <div>
                        <span>9- </span>بهره بردار اجازه برگزاری کلاس آموزشی در شرایط منعقده فوق و یا دریافت هرگونه وجهی از هنر جویان را ندارد .
                      </div>
                      <div>
                        <span>10- </span>
                        در قرارداد های بلند مدت ( بیش از چهار جلسه در ماه ) حداقل نصف مبلغ کل قرارداد قبل از شروع اولین جلسه از بهره بردار وصول خواهد شد . و الباقی مبلغ نیز قبل از شروع جلسات باقیمانده میبایست پرداخت گردد . نماینده سازمان ورزش شهرداری (مدیر مجموعه ) مسئول مالی و اداری مجموعه بهره
                        بردار ماده : 5فسخ قرارداد در صورت عدم رعایت شرایط قرارداد توسط بهره بردار نماینده سازمان میتواند نسبت به فسخ قرارداد اقدام نماید و از زمان اعلام فسخ ، بهره بردار حق حضور و استفاده از موضوع قرارداد را ندارد . مبلغ باقیمانده بعنوان خسارت عدم انجام تعهد به نفع سازمان ضبط میگردد
                        و یا سازمان می تواند نسبت به اسناد ضمانت بهره بردار بعنوان خسارت عدم انجام تعهد اقدام نماید. ماده : 6شرایط برقراری مسابقات در صورت انجام مسابقات رسمی و غیر رسمی حضور آمبولانس ، پزشکیار و نیروی انتظامی الزامی بوده و مسئولیت هماهنگی با بهره بردار می باشد . ماده : 7حل اختلاف در
                        صورت بروز هرگونه اختلاف بین طرفین ابتدا از طریق مذاکره و در صورت عدم حل اختلاف رای مدیر حقوقی سازمان برای طرفین لازم الاجراست . این قرارداد در هفت ماده و ده بند و دو تبصره و در سه نسخه واحد المتن و الاعتبار تنظیم ، امضاء و مبادله گردید
                      </div>
                    </div>

                    <div className="text-dark " style={{fontSize: "20px", marginTop: "40px"}}>
                      بهره بردار: <strong>{data.personName}</strong>
                    </div>

                    <div className="text-dark " style={{fontSize: "20px", marginTop: "40px"}}>
                      مسئول مالی و اداری مجموعه: <strong>{data.locationFinancialManager}</strong>
                    </div>

                    <div className="text-dark " style={{fontSize: "20px", marginTop: "40px"}}>
                      نماینده سازمان ورزش شهرداری (مدیر مجموعه):<strong>{data.locationManager}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaceRentalPrint;
