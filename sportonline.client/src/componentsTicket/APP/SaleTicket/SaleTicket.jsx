import axios from "axios";
import {toast} from "react-toastify";
import {getUrl} from "../picker/utils";
import {useNavigate} from "react-router-dom";
import {loadPicker} from "../picker/pickerSlice";
import PickerOption from "../picker/PickerOption";
import {useDispatch, useSelector} from "react-redux";
import React, {useEffect, useState, useRef} from "react";
import {Row, Col, Form, Button, Modal} from "react-bootstrap";
import {GetPage, TicketCountChange, DiscountChange, InsertItem} from "./SaleTicketFunctions";

const SaleTicket = () => {
  const ref = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pageTitle, setPageTitle] = useState("");
  const [validated, setValidated] = useState(false);
  const {pickers} = useSelector((state) => state.pickerReducer);
  const [paymentTypeId, setPaymentTypeId] = useState(null);
  const data = useSelector((state) => state.pickerReducer);

  const [fields, setFields] = useState({
    price: 0,
    isUsed: true,
    sessionId: 0,
    paidPrice: 0,
    isPrinted: true,
    payablePrice: 0,
    paymentList: [],
    discountTypeId: null,
    nationalCode: "",
    discountPrice: 0,
    ticketCount: null,
    discountPercentage: 0,
    remainingCapacity: null,
    usedCredit: false,
  });

  const getpageTitle = async () => {
    const {message} = await GetPage();
    setPageTitle(message);
  };

  const formIsValid = () => {
    var form = ref?.current;
    if (form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };

  useEffect(() => {
    getpageTitle();

    dispatch(
      loadPicker({
        url: "TicketField",
        picker: "TicketField",
      })
    );
    dispatch(
      loadPicker({
        url: "DiscountType",
        picker: "DiscountType",
        condition: `courseTypeId=9`,
      })
    );
    dispatch(
      loadPicker({
        url: "PaymentType",
        picker: "PaymentType",
      })
    );
  }, []);

  const fieldHandler = (e) => {
    const {name, value} = e.target;
    setFields({
      ...fields,
      [name]: parseInt(value),
    });
    dispatch(
      loadPicker({
        url: "TicketCourse",
        picker: "TicketCourse",
        condition: `fieldId=${+value}`,
      })
    );
  };

  const courseHandler = (e) => {
    const {name, value} = e.target;
    setFields({
      ...fields,
      [name]: parseInt(value),
    });
    dispatch(
      loadPicker({
        url: "TicketSession",
        picker: "TicketSession",
        // condition: `fieldId=${+value}`,
      })
    );
  };

  const selectorHandler = (e) => {
    const {name, value} = e.target;
    setFields({
      ...fields,
      [name]: +value,
    });
  };

  const getPickerOptions = () => {
    if (data.isSuccess) {
      var list = data.pickers?.PaymentType;
      if (fields.usedCredit || fields.discountTypeId > 0) {
        list = list.filter(function (item) {
          return item.id !== "2";
        });
      }
      var result = list?.map((option, index) => {
        return (
          <option key={index + 1} value={option.id}>
            {option.title || option.classServices}
          </option>
        );
      });
      if (result) {
        return [
          <option key={0} value="">
            {"انتخاب کنید"}
          </option>,
          ...result,
        ];
      }
    }
    return null;
  };
  return (
    <div className="container-fluid ">
      <div className="block-header">
        <div className="row clearfix ">
          <div className="col-md-12 col-sm-12">
            <div className="card planned_task">
              <div className="header">
                <h2>{pageTitle}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row-clearfix">
        <div className="col-12">
          <Form validated={validated} ref={ref} noValidate>
            <div className="card planned_task">
              <div className="body">
                <div className="card planned_task">
                  <div className="body">
                    <div className="row ">
                      <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                        <Form.Group as={Row} className="mb-3" controlId="fieldId">
                          <Form.Label column sm="2">
                            رشته
                          </Form.Label>
                          <Col sm="8">
                            <Form.Select className="custom-select" required name="fieldId" disabled={fields.paymentList?.some((payment) => payment.paymentTypeId == 2)} value={fields.fieldId} onChange={fieldHandler}>
                              <PickerOption picker={"TicketField"} />
                            </Form.Select>
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="courseId">
                          <Form.Label column sm="2">
                            دوره
                          </Form.Label>
                          <Col sm="8">
                            <Form.Select className="custom-select" name="courseId" value={fields.courseId} disabled={fields.paymentList?.some((payment) => payment.paymentTypeId == 2)} onChange={courseHandler}>
                              {fields.fieldId ? <PickerOption picker={"TicketCourse"} /> : <option> انتخاب کنید</option>}
                            </Form.Select>
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="sessionId">
                          <Form.Label column sm="2">
                            سانس
                          </Form.Label>
                          <Col sm="8">
                            <Form.Select
                              className="custom-select"
                              name="sessionId"
                              disabled={fields.paymentList?.some((payment) => payment.paymentTypeId == 2)}
                              onChange={(e) => {
                                const remainingCapacity = pickers?.TicketSession.filter((item) => {
                                  return item.id == e.target.value;
                                }).map((item) => {
                                  return item.remainingCapacity;
                                });
                                setFields({
                                  ...fields,
                                  sessionId: +e.target.value,
                                  remainingCapacity: remainingCapacity[0],
                                });
                              }}>
                              {fields.courseId ? <PickerOption picker={"TicketSession"} /> : <option> انتخاب کنید</option>}
                            </Form.Select>
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="remainingCapacity">
                          <Form.Label column sm="2">
                            ظرفیت باقی مانده
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control name="remainingCapacity" value={fields.remainingCapacity} disabled onChange={selectorHandler} />
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="ticketCount">
                          <Form.Label column sm="2">
                            تعداد
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control
                              min={1}
                              required
                              disabled={fields.paymentList?.some((payment) => payment.paymentTypeId == 2)}
                              name="ticketCount"
                              value={fields.ticketCount}
                              max={fields.remainingCapacity}
                              onChange={(e) => {
                                setFields({
                                  ...fields,
                                  ticketCount: e.target.value,
                                  discountTypeId: null,
                                });
                              }}
                              onBlur={async (e) => {
                                const {result} = await TicketCountChange(e.target.value, fields.sessionId);
                                setFields((prevFields) => ({
                                  ...prevFields,
                                  ...result,
                                  discountTypeId: null,
                                }));
                              }}
                            />
                          </Col>
                          <Form.Control.Feedback type="invalid">فیلد تعداد الزامی است!</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="discountTypeId">
                          <Form.Label column sm="2">
                            تخفیف عمومی
                          </Form.Label>
                          <Col sm="8">
                            <Form.Select
                              className="custom-select"
                              name="discountTypeId"
                              disabled={paymentTypeId == 2 || fields.paymentList?.some((payment) => payment.paymentTypeId == 2)}
                              value={fields.discountTypeId}
                              onChange={async (e) => {
                                const data = {
                                  price: fields.totalPrice,
                                  discountTypeId: parseInt(+e.target.value),
                                };
                                const {type, result} = await DiscountChange(data);
                                if (type == 0) {
                                  setFields({
                                    ...fields,
                                    price: result.price,
                                    payablePrice: result.payablePrice,
                                    discountPrice: result.discountPrice,
                                    discountTypeId: result.discountTypeId,
                                    discountPercentage: result.discountPercentage,
                                  });
                                } else {
                                  setFields({
                                    ...fields,
                                    discountTypeId: parseInt(+e.target.value),
                                  });
                                }
                              }}>
                              <PickerOption picker={"DiscountType"} />
                            </Form.Select>
                          </Col>
                        </Form.Group>
                      </div>

                      <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                        <Form.Group as={Row} className="mb-3" controlId="totalPrice">
                          <Form.Label column sm="2">
                            مبلغ کل
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control name="totalPrice" value={fields.totalPrice} disabled className="form-control" />
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="price">
                          <Form.Label column sm="2">
                            مبلغ
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control name="price" value={fields.price} disabled className="form-control" />
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="discountPercentage">
                          <Form.Label column sm="2">
                            میزان تخفیف
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control disabled className="form-control" value={fields.discountPercentage ?? 0} name="discountPercentage" />
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="discountPrice">
                          <Form.Label column sm="2">
                            مبلغ تخفیف
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control className="form-control" disabled name="discountPrice" value={fields.discountPrice ?? 0} />
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="payablePrice">
                          <Form.Label column sm="2">
                            مبلغ قابل پرداخت
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control onChange={selectorHandler} disabled name="payablePrice" value={fields.payablePrice} className="form-control" />
                          </Col>
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
                          <Form.Label column sm="2">
                            کد پیگیری
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control />
                          </Col>
                        </Form.Group>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card planned_task">
                  <div className="header">
                    <h2>پرداخت</h2>
                  </div>
                  <div className="body">
                    <div className="row ">
                      <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                        <Form.Group as={Row} className="mb-3" controlId="paymentTypeId">
                          <Form.Label column sm="2">
                            روش پرداخت
                          </Form.Label>
                          <Col sm="8">
                            <Form.Select
                              className="custom-select"
                              value={fields.paymentTypeId}
                              onChange={(e) => {
                                setPaymentTypeId(+e.target.value);
                              }}>
                              {getPickerOptions()}
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">انتخاب روش پرداخت الزامی است!</Form.Control.Feedback>
                          </Col>
                        </Form.Group>

                        {paymentTypeId == 2 && (
                          <Form.Group as={Row} className="mb-3" controlId="nationalCode">
                            <Form.Label column sm="2">
                              کدملی
                            </Form.Label>
                            <Col sm="8">
                              <Form.Control
                                required
                                name="nationalCode"
                                value={fields.nationalCode}
                                onChange={(e) => {
                                  setFields({
                                    ...fields,
                                    nationalCode: e.target.value,
                                  });
                                }}
                              />
                            </Col>
                            <Form.Control.Feedback type="invalid">فیلد کدملی الزامی است!</Form.Control.Feedback>
                          </Form.Group>
                        )}
                      </div>

                      <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                        <Form.Group as={Row} name="payablePrice" value={fields.payablePrice} className="mb-3" controlId="paymentList">
                          <Form.Label column sm="2">
                            پرداخت ها
                          </Form.Label>
                          <Col sm="8">
                            <Form.Control as="textarea" disabled defaultValue={(fields.paymentList?.length > 0 ? "پرداخت اعتباری: " : "") + fields.paymentList?.map((item) => item.paymentPrice).join("\n")} style={{height: "70px"}} className="form-control" />
                          </Col>
                        </Form.Group>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Form>
          <div className="row mt-4">
            <div className="col-lg-6 col-sm-12 col-md-6 text-center">
              <Button
                className="btn btn-outline-primary w-100 mt-3"
                onClick={async (e) => {
                  if (!formIsValid()) return;
                  const list = [...fields.paymentList];
                  const item = {
                    idDone: false,
                    isCredit: false,
                    paymentPrice: fields.payablePrice,
                    paymentTypeId: paymentTypeId,
                  };
                  list.push(item);
                  const data = {
                    ...fields,
                    paymentList: list,
                  };

                  const {result, type, id} = await InsertItem(data, navigate);
                  if (type == 200) {
                    navigate(`/TicketPrint/${id}`);
                  }
                  setFields({...fields, ...result});
                }}>
                تایید و چاپ
              </Button>
            </div>
            <div className="col-lg-6 col-sm-12 col-md-6 mt-3">
              <button className="btn btn-outline-danger w-100 ">انصراف</button>{" "}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaleTicket;
