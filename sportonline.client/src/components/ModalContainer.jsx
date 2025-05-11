import React, { useRef, useState } from "react";
import {
  Button,
  ButtonGroup,
  Card,
  Col,
  Container,
  Form,
  InputGroup,
  Modal,
  Row,
} from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import CountdownTimer from "./CountdownTimer";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function ModalContainer({ show, handleClose, detail, tableData, setShow }) {
  const [counter, setcounter] = useState(1);
  const location = useLocation();
  const navigate = useNavigate();
  const [validate, setValidate] = useState(false);
  const [payment, setPayment] = useState({
    creditCard: true,
    wallet: false,
    mobile: null,
  });
  const ref = useRef();
  const [login, setLogin] = useState(false);
  const [code, setCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [capacity, setCapacity] = useState(tableData.remainingCapacity);
  const [timerStarted, setTimerStarted] = useState(false);
  const [payCreditCard, setPayCreditCard] = useState(false);
  const [payWallet, setPayWallet] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const totalPrice = counter * tableData.price;
  const remainingcapacity = (count) => {};
  console.log(tableData);
  const handlePhoneNumberChange = (e) => {
    const inputPhoneNumber = e.target.value;
    setPhoneNumber(inputPhoneNumber);
    const phoneNumberPattern = /^09\d{9}$/;
    setIsValid(phoneNumberPattern.test(inputPhoneNumber));
  };
  const confirmSms = async () => {
    await axios
      .get(`Authenticate/ConfirmSms?mobile=${phoneNumber}&code=${code}`)
      .then((res) => {
        if (res.data.resultData.result) {
          toast.success("باموفقیت وارد شدید", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
          toast.success(" به صفحه پرداخت منتقل میشوید... ", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
          setShow(true);
          setPayCreditCard(false);
          setTimeout(() => {
            handleClose();
          }, 300);
        } else {
          toast.error("     کد وارد شده اشتباه است... ", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        }
      });
    };

  const ticketReservation = async () => {
    try {
      await axios
        .post(
          `getcomplex/TicketReservation`,
          {
            complexId: parseInt(tableData.complexId),
            sessionId: tableData.id,
            date: tableData.startTime,
            count: counter,
            mobile: phoneNumber,
            gender: tableData.gender,
            fieldId: tableData.fieldId,
          },
          {
            headers: {
              Authorization: JSON.parse(localStorage.getItem("token")),
            },
          }
        )
        .then((res) => {
          console.log(res);
        });
    } catch (error) {}
    };

  const sendSmsForAuthentication = async () => {
    await axios
      .get(`Authenticate/SendSmsForAuthentication?mobile=${phoneNumber}`)
      .then((res) => {
        if (res.data.resultData.result) {
          toast.success(`کد به شماره${phoneNumber} ارسال گردید`, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        } else {
          toast.error(`خطا شماره همراه معتبر نمی باشید `, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        }
      });
  };
  const authenticate = async () => {
    await axios.post(`Authenticate/Athorization`).then((res) => {
      window.open(res.data, "_blank");
      console.log(res);
      const currentRoute = location.pathname;
      localStorage.setItem("currentPage", JSON.stringify(currentRoute));
    });
  };
  const handleSubmit = () => {
    const formRef = ref.current;
    if (!formRef.checkValidity()) {
      setValidate(true);
      return;
    }
    sendSmsForAuthentication();

    if (payment.creditCard) {
      if (isValid) {
        setShow(false);
        setPayCreditCard(true);
        setPayWallet(false);
        setTimerStarted(true);
      }
    } else if (payment.wallet) {
      setShow(false);
      setPayCreditCard(false);
      setPayWallet(true);
    }
  };

  return (
    <>
      <ToastContainer />{" "}
      <Modal size="lg" show={show} onHide={handleClose}>
        <Modal.Header dir="rtl">
          <h4
            style={{ textAlign: "center", fontWeight: "bold", color: "black" }}
          >
            {" "}
            رزرو بلیت
          </h4>
        </Modal.Header>
        <Modal.Body>
          <Row className="mr-2 ml-2">
            <Col lg={6}>
              <Row>
                <Col>
                  <FontAwesomeIcon
                    size="md"
                    icon={solid.faMapLocation}
                    style={{ color: "orange", marginLeft: "5px" }}
                  />
                  <strong>مجموعه:</strong>
                  <span> {detail?.title}</span>
                </Col>
              </Row>
              <Row>
                <Col>
                  <FontAwesomeIcon
                    size="md"
                    icon={solid.faLocation}
                    style={{ color: "orange" }}
                  />
                  <strong> {tableData.place}</strong>
                </Col>
              </Row>
              <Row>
                {" "}
                <Col>
                  <FontAwesomeIcon
                    size="md"
                    icon={solid.faUser}
                    style={{ color: "orange", marginLeft: "5px" }}
                  />
                  <strong>سانس</strong>
                  <span>
                    {" "}
                    : {tableData.gender == 214 ? "اقایان" : "بانوان"}
                  </span>
                </Col>
              </Row>
              <Row>
                {" "}
                <Col>
                  <FontAwesomeIcon
                    size="md"
                    icon={solid.faCalendar}
                    style={{ color: "orange", marginLeft: "5px" }}
                  />
                  <strong>تاریخ</strong>
                  <span> : {tableData.persianFinishDate}</span>
                </Col>
              </Row>
              <Row>
                {" "}
                <Col>
                  <FontAwesomeIcon
                    size="md"
                    icon={solid.faClock}
                    style={{ color: "orange", marginLeft: "5px" }}
                    className="ml-2"
                  />
                  <strong>زمان:</strong>
                  <span> {tableData.persianStartTime}</span>
                  <span> تا {tableData.persianFinishTime}</span>
                </Col>
              </Row>
            </Col>
            <Col lg={6}>
              <Row>
                <Col>تعداد بلیت:</Col>
                <Col>
                  <Button style={{ backgroundColor: "blue" }}>
                    <Row>
                      <Col>
                        {" "}
                        <FontAwesomeIcon
                          size="md"
                          icon={solid.faCirclePlus}
                          onClick={(e) => {
                            if (counter < 10) {
                              remainingcapacity();
                              setcounter((prev) => prev + 1);
                            }
                          }}
                        />
                      </Col>
                      <Col style={{ fontWeight: "bold" }}>{counter}</Col>
                      <Col>
                        <FontAwesomeIcon
                          icon={solid.faMinusCircle}
                          onClick={(e) => {
                            if (counter > 1) {
                              remainingcapacity();
                              setcounter((prev) => prev - 1);
                            }
                          }}
                        />
                      </Col>
                    </Row>
                  </Button>
                </Col>
              </Row>
              <Row>
                <Col>قیمت هر بلیت</Col>
                <Col> {tableData.price} </Col>
              </Row>
              <Row>
                <Col>قیمت کل</Col>
                <Col> {totalPrice} </Col>
              </Row>
              <Row>
                <Col> ظرفیت باقیمانده</Col>
                <Col> {tableData.remainingCapacity} </Col>
              </Row>
            </Col>
          </Row>
          <hr />
          <Row style={{ marginRight: "5px" }}>
            <Row>نحوه پرداخت را انتخاب کنبد...</Row>
            <Row>
              <Col>
                <FontAwesomeIcon
                  size="lg"
                  icon={solid.faWallet}
                  style={{ color: "orange", marginLeft: "5px" }}
                />

                <span>
                  کیف پول
                  <Form.Check
                    reverse
                    checked={payment.wallet}
                    name="group1"
                    type="radio"
                    onChange={() => {
                      setPayment((prev) => {
                        const temp = {
                          ...prev,
                          wallet: true,
                          creditCard: false,
                        };
                        return temp;
                      });
                    }}
                  />
                </span>
              </Col>
              <Col>
                <FontAwesomeIcon
                  size="lg"
                  icon={solid.faCreditCard}
                  style={{ color: "orange", marginLeft: "5px" }}
                />
                <span> پرداخت اینترنتی</span>
                <div className="mb-3">
                  <Form.Check
                    checked={payment.creditCard}
                    reverse
                    name="group1"
                    type="radio"
                    onChange={() => {
                      setPayment((prev) => {
                        const temp = {
                          ...prev,
                          wallet: false,
                          creditCard: true,
                        };
                        return temp;
                      });
                    }}
                  />
                </div>
              </Col>
            </Row>
            <Row>
              {payment.wallet ? (
                <>
                  <Row
                    style={{ marginTop: "5px", marginButton: "5px" }}
                    className=" text-danger"
                  >
                    توجه برای استفاده از کیف پول ابتدا وارد سیستم شوید!!!
                  </Row>
                  <Row>
                    <Col>
                      {!JSON.parse(localStorage.getItem("user")) && (
                        <Button
                          onClick={() => {
                            authenticate();
                          }}
                          className="ml-3"
                          style={{ marginLeft: "13px", marginBottom: "20px" }}
                          variant="success"
                        >
                          {" "}
                          <FontAwesomeIcon
                            icon={solid.faUser}
                            className="ml-3 mr-3"
                            style={{ marginLeft: "8px" }}
                          />
                          ورود/عضویت شهروندان
                        </Button>
                      )}
                    </Col>
                  </Row>
                </>
              ) : (
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label style={{ color: "red" }}>
                    تلفن همراه <span>*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    className="text-dark w-50"
                    required
                    maxLength={11}
                    value={phoneNumber}
                    ref={ref}
                    placeholder="شماره تلفن خود را وارد نمایید...."
                    onChange={handlePhoneNumberChange}
                  />
                  {!isValid && (
                    <Form.Text className="text-danger">
                      فرمت تلفن همراه اشتباه است
                    </Form.Text>
                  )}
                </Form.Group>
              )}
            </Row>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="success"
            onClick={(e) => {
              handleSubmit();
            }}
          >
            تایید
          </Button>
          <Button variant="danger" onClick={handleClose}>
            انصراف
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal
        size="lg"
        show={payWallet}
        onHide={() => {
          setPayWallet(false);
          setShow(true);
        }}
      >
        <Modal.Header dir="rtl">
          <h4
            style={{ textAlign: "center", fontWeight: "bold", color: "black" }}
          >
            {" "}
            ورود به سامانه
          </h4>
        </Modal.Header>
        <Modal.Body>ابتدا لطفا وارد سامانه شوید.....</Modal.Body>
        <Modal.Footer>
          <Button variant="warning">ورود</Button>
          <Button
            variant="danger"
            onClick={() => {
              setLogin(false);
              setShow(true);
            }}
          >
            انصراف
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal
        size="lg"
        show={payCreditCard}
        onHide={() => {
          setPayCreditCard(false);
          setShow(true);
        }}
      >
        <Modal.Header dir="rtl">
          <p
            style={{ textAlign: "center", fontWeight: "bold", color: "black" }}
          >
            {" "}
            کد تاییدیه به شماره تلفن شما ارسال گردید
          </p>
        </Modal.Header>
        <Modal.Body>
          <Container>
            <Row>
              <Col lg={8} className="mx-auto">
                <strong>تایید تلفن همراه</strong>
                <Card>
                  <Card.Body>
                    <Form.Group className="mb-3">
                      <Form.Label>کدتایید </Form.Label>
                      <InputGroup>
                        <Form.Control
                          type="text"
                          className="form-control text-dark"
                          placeholder="کد تایید"
                          maxLength={6}
                          style={{
                            color: "black",
                            borderRadius: "0px",
                          }}
                          onChange={(e) => {
                            setCode(e.target.value);
                          }}
                        />
                      </InputGroup>

                      <Form.Text>
                        {timerStarted && (
                          <CountdownTimer
                            duration={120}
                            setTimerStarted={setTimerStarted}
                          />
                        )}
                      </Form.Text>
                    </Form.Group>
                    <Button
                      variant="outline-info"
                      onClick={() => {
                        setTimerStarted(true);
                        setTimeout(() => {
                          sendSmsForAuthentication();
                        }, 300);
                      }}
                    >
                      ارسال مجدد کد تایید
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </Modal.Body>
        <Modal.Footer>
          <ButtonGroup>
            <Button
              variant="success"
              disabled={code.length !== 6}
              style={{ borderRadius: "10px", marginLeft: "5px" }}
              onClick={() => {
                confirmSms();
              }}
            >
              پرداخت {""}
              {totalPrice.toLocaleString("fa-IR")}ريال
            </Button>
            <Button
              style={{ borderRadius: "10px", marginLeft: "5px" }}
              variant="danger"
              onClick={() => {
                setShow(true);
                setPayCreditCard(false);
              }}
            >
              انصراف
            </Button>
          </ButtonGroup>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ModalContainer;
