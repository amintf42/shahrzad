import axios from "axios";
import {getUrl} from "../picker/utils";
import {showMessage} from "../service/utilitys";
import {loadPicker} from "../picker/pickerSlice";
import PickerOption from "../picker/PickerOption";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import React, {useEffect, useState, useRef} from "react";
import "../../../../src/assets/css/OpenDatedTicketSale.css";
import {Row, Col, Form, Button, Modal, Card} from "react-bootstrap";

const OpenDatedTicketSale = () => {
  const ref = useRef();
  const {id} = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [validated, setValidated] = useState(false);
  const [paymentTypeId, setPaymentTypeId] = useState(null);
  const data = useSelector((state) => state.pickerReducer);
  const [nationalCodeBox, setNationalCodeBox] = useState(false);

  const [pageTitle, setPageTitle] = useState({
    userId: 0,
    fullname: "",
    placeTitle: "",
    locationName: "",
  });
  const [item, setItem] = useState({
    price: 0,
    placeId: 0,
    currency: 44,
    isUsed: true,
    paidPrice: 0,
    ticketTypeId: 0,
    isPrinted: true,
    payablePrice: 0,
    paymentList: [],
    discountId: null,
    nationalCode: "",
    discountPrice: 0,
    ticketCount: null,
    ticketTariffId: 0,
    usedCredit: false,
    discountPercentage: 0,
  });

  useEffect(() => {
    getpageTitle();
    dispatch(
      loadPicker({
        url: "AccessTicketType",
        picker: "AccessTicketType",
        parentField: `${id}`,
      })
    );
    dispatch(
      loadPicker({
        url: "Enumerable",
        picker: "EnumerableCurrency",
        condition: "Currency",
      })
    );
    dispatch(
      loadPicker({
        url: "PaymentType",
        picker: "PaymentType",
      })
    );
    dispatch(
      loadPicker({
        url: "DiscountType",
        picker: "DiscountType",
      })
    );
  }, []);

  const formIsValid = () => {
    var form = ref?.current;
    if (form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };

  const getpageTitle = async () => {
    try {
      axios.get(getUrl(`OpenDatedTicketSale/GetOpenDatedSalePageTitle?placeId=${id}`)).then((res) => {
        const data = {
          userId: res.data.result.userId,
          fullname: res.data.result.fullname,
          placeTitle: res.data.result.placeTitle,
          locationName: res.data.result.locationName,
        };
        setPageTitle({...pageTitle, ...data});
      });
    } catch (error) {}
  };

  const ticketCountChange = async (value) => {
    try {
      axios.get(getUrl(`OpenDatedTicketSale/TicketCountChange?ticketCount=${value}&placeId=${id}&currency=${item.currency}&ticketTypeId=${item.ticketTypeId}`)).then((res) => {
        if (res.data.type == 0) {
          const data = {
            price: res.data.result.price,
            ticketCount: res.data.result.ticketCount,
            payablePrice: res.data.result.payablePrice,
            discountPrice: res.data.result.discountPrice,
            ticketTariffId: res.data.result.ticketTariffId,
            discountPercentage: res.data.result.discountPercentage,
          };
          setItem({...item, ...data});
        } else showMessage(res.data.type, res.data.message);
      });
    } catch (error) {}
  };

  const insertItem = async () => {
    if (!formIsValid()) return;
    const list = [...item.paymentList];
    const a = {
      idDone: false,
      isCredit: false,
      paymentPrice: item.payablePrice,
      paymentTypeId: paymentTypeId,
    };
    list.push(a);
    const data = {
      ...item,
      placeId: id,
      paymentList: list,
    };
    try {
      setTimeout(() => {
        axios.post(getUrl("OpenDatedTicketSale/PayCheck"), data).then((res) => {
          if (res.data.type == 0) {
           
            navigate(`/OpenDatedTicketPrint/${res.data.result?.result.id}`);
          } else {
            showMessage(res.data.type, res.data.message);

            if (res.data.result) {
              const data = {
                paidPrice: res.data.result?.paidPrice,
                usedCredit: res.data.result?.usedCredit,
                paymentList: res.data.result?.paymentList,
                payablePrice: res.data.result?.payablePrice,
              };
              setItem({...item, ...data});
            }
          }
        });
      }, 300);
    } catch (error) {}
  };

  const selectorHandler = (e) => {
    const {name, value} = e.target;
    setItem({
      ...item,
      [name]: +value,
    });
  };

  const inputHandler = (e) => {
    const {name, value} = e.target;
    setItem({
      ...item,
      [name]: value,
    });
  };

  const getPickerOptions = () => {
    if (data.isSuccess) {
      var list = data.pickers?.PaymentType;
      if (item.usedCredit) {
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
    <div className="container-fluid">
      <div className="block-header">
        <div className="row clearfix">
          <div className="card planned_task">
            <div className="header">
              <div className="row align-items-center">
                <div className="d-flex flex-column flex-md-row align-items-center w-100">
                  <h1 className="col mx-4">
                    <span>{"فروش بلیط بدون سانس "} </span>
                    {pageTitle?.locationName && <span>{" > "}</span>}
                    <span>{pageTitle?.locationName}</span>
                    {pageTitle?.placeTitle && <span>{" > "} </span>}
                    <strong style={{color: "#17c2d7"}}>{pageTitle?.placeTitle}</strong>
                  </h1>
                  <div
                    className="col col-md-auto mx-5 mt-2 mt-md-0 user-info"
                    disabled
                    style={{
                      color: "white",
                      cursor: "default",
                      padding: "5px 10px",
                      borderRadius: "3px",
                      textAlign: "center",
                      borderColor: "#17a2b8",
                      display: "inline-block",
                      backgroundColor: "#17a2b8",
                      border: "1px solid #17a2b8",
                    }}>
                    {pageTitle?.fullname}
                  </div>
                </div>
              </div>
            </div>
            <div className="row-clearfix">
              <div className="col-12">
                <Form validated={validated} ref={ref} noValidate>
                  <div className="card planned_task">
                    <div className="body">
                      <div className="row ">
                        <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                          <Form.Group as={Row} className="mb-3" controlId="ticketTypeId">
                            <Form.Label column sm="2">
                              نوع بلیط
                            </Form.Label>
                            <Col sm="8">
                              <Form.Select className="custom-select" required name="ticketTypeId" value={item.ticketTypeId} onChange={selectorHandler}>
                                <PickerOption picker={"AccessTicketType"} />
                              </Form.Select>
                            </Col>
                            <Form.Control.Feedback type="invalid">نوع بلیط الزامی است!</Form.Control.Feedback>
                          </Form.Group>
                          <Form.Group as={Row} className="mb-3" controlId="ticketCount">
                            <Form.Label column sm="2">
                              تعداد
                            </Form.Label>
                            <Col sm="8">
                              <Form.Control
                                required
                                min={1}
                                name="ticketCount"
                                value={item.ticketCount}
                                onChange={inputHandler}
                                onBlur={(e) => {
                                  ticketCountChange(e.target.value);
                                }}
                              />
                            </Col>
                            <Form.Control.Feedback type="invalid"> تعداد بلیط الزامی است!</Form.Control.Feedback>
                          </Form.Group>
                        </div>

                        <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                          <Form.Group as={Row} className="mb-3" controlId="currency">
                            <Form.Label column sm="2">
                              نوع واحد پول
                            </Form.Label>
                            <Col sm="8">
                              <Form.Select className="custom-select" required name="currency" value={item.currency} onChange={selectorHandler}>
                                <PickerOption picker="EnumerableCurrency" />
                              </Form.Select>
                            </Col>
                          </Form.Group>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* تخفیف****************************************************************************************************************/}
                  <div className="card planned_task" hidden>
                    <div className="header my-3">
                      <h2 className=" text-secondary">تخفیف</h2>
                    </div>
                    <div className="body">
                      <div className="row ">
                        <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                          <Form.Group as={Row} className="mb-3" controlId="discountId">
                            <Form.Label column sm="2">
                              تخفیف عمومی
                            </Form.Label>
                            <Col sm="10">
                              <Form.Select className="custom-select" name="discountId" value={item.discountId} onChange={selectorHandler}>
                                <PickerOption picker={"DiscountType"} />
                              </Form.Select>
                            </Col>
                          </Form.Group>

                          <Form.Group as={Row} className="mb-3" controlId="discountPercentage">
                            <Form.Label column sm="2">
                              میزان تخفیف
                            </Form.Label>
                            <Col sm="10">
                              <Form.Control disabled name="discountPercentage" value={item.discountPercentage} className="form-control" />
                            </Col>
                          </Form.Group>
                        </div>

                        <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                          <Form.Group as={Row} className="mb-3" controlId="discountPrice">
                            <Form.Label column sm="2">
                              مبلغ تخفیف
                            </Form.Label>
                            <Col sm="10">
                              <Form.Control disabled name="discountPrice" value={item.discountPrice} className="form-control" />
                            </Col>
                          </Form.Group>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* پرداخت****************************************************************************************************************/}
                  <div className="card planned_task">
                    <div className="header my-3">
                      <h2 className=" text-secondary">پرداخت</h2>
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
                                required
                                name="paymentTypeId"
                                value={item.paymentTypeId}
                                onChange={(e) => {
                                  if (+e.target.value === 2) {
                                    setNationalCodeBox(true);
                                  }
                                  setPaymentTypeId(+e.target.value);
                                }}>
                                {getPickerOptions()}
                              </Form.Select>
                            </Col>
                          </Form.Group>

                          <Form.Group as={Row} className="mb-3" controlId="price">
                            <Form.Label column sm="2">
                              مبلغ کل
                            </Form.Label>
                            <Col sm="8">
                              <Form.Control
                                disabled
                                name="price"
                                value={item.price}
                                className="form-control"
                                defaultValue="100,000,000"
                                onChange={(e) => {
                                  setItem({
                                    ...item,
                                    price: parseFloat(+e.target?.value),
                                  });
                                }}
                              />
                            </Col>
                          </Form.Group>

                          <Form.Group as={Row} className="mb-3" controlId="payablePrice">
                            <Form.Label column sm="2">
                              مبلغ قابل پرداخت
                            </Form.Label>
                            <Col sm="8">
                              <Form.Control disabled name="payablePrice" className="form-control" value={item.payablePrice} />
                            </Col>
                          </Form.Group>
                        </div>
                        <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                          <Form.Group as={Row} className="mb-3" controlId="paidPrice">
                            <Form.Label column sm="2">
                              مبلغ پرداخت شده
                            </Form.Label>
                            <Col sm="8">
                              <Form.Control disabled name="payablePrice" value={item.paidPrice} className="form-control" />
                            </Col>
                          </Form.Group>

                          <Form.Group as={Row} name="paymentPrice" value={item.payablePrice} className="mb-3" controlId="paymentPrice">
                            <Form.Label column sm="2">
                              پرداخت ها
                            </Form.Label>
                            <Col sm="8">
                              <Form.Control as="textarea" disabled defaultValue={(item.paymentList?.length > 0 ? "پرداخت اعتباری: " : "") + item.paymentList?.map((item) => item.paymentPrice).join("\n")} style={{height: "70px"}} className="form-control" />
                            </Col>
                          </Form.Group>
                        </div>
                      </div>
                    </div>
                  </div>
                </Form>
                <div className="row mt-4">
                  <div className="col-lg-6 col-sm-12 col-md-6 text-center">
                    <Button
                      className="btn btn-outline-primary w-100 mt-3"
                      onClick={(e) => {
                        insertItem();
                      }}>
                      تایید و چاپ
                    </Button>
                  </div>
                  <div className="col-lg-6 col-sm-12 col-md-6 mt-3">
                    <button className="btn btn-outline-danger w-100 ">انصراف</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        show={nationalCodeBox}
        onHide={() => {
          setNationalCodeBox(false);
        }}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="formPlaintextPassword">
            <Form.Label column sm="3">
              کد ملی
            </Form.Label>

            <Form.Control
              name="nationalCode"
              className="form-control"
              onChange={inputHandler}
              onKeyDown={(e) => {
                if (e.key == "Enter") {
                  setNationalCodeBox(false);
                }
              }}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <>
            <Button
              variant="danger"
              onClick={() => {
                setNationalCodeBox(false);
              }}>
              بستن
            </Button>
          </>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default OpenDatedTicketSale;
