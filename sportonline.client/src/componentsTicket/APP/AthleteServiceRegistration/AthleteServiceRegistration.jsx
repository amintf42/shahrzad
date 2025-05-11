import ProgramModal from "./ProgramModal";
import { useNavigate } from "react-router-dom";
import { loadPicker } from "../picker/pickerSlice";
import PickerOption from "../picker/PickerOption";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DataPicker } from "../../../frameworkTicket/DataPicker";
import { Row, Col, Form, Button, Modal, InputGroup } from "react-bootstrap";
import {
  DiscountChange,
  GetPage,
  ServiceChange,
  ProgramModelData,
  InsertItem,
} from "./AthleteServiceFunctions";

const AthleteServiceRegistration = () => {
  const ref = useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleShow = () => setShow(true);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [pageTitle, setPageTitle] = useState("");
  const [paymentTypeId, setPaymentTypeId] = useState(null);
  const data = useSelector((state) => state.pickerReducer);
  const [validated, setValidated] = useState(false);
  const [monthStatus, setMonthStatus] = useState("");
  const [programData, setProgramData] = useState([]);
  const { pickers } = useSelector((state) => state.pickerReducer);

  const [fields, setFields] = useState({
    price: 0,
    isUsed: true,
    paidPrice: 0,
    personId: null,
    serviceId: null,
    isPrinted: true,
    paymentList: [],
    payablePrice: 0,
    discountTypeId: null,
    discountPrice: 0,
    usedCredit: false,
    discountPercentage: 0,
    remainingCapacity: null,
  });

  const formIsValid = () => {
    var form = ref?.current;
    if (form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };

  const getpageTitle = async () => {
    const { message, status } = await GetPage();
    setPageTitle(message);
    setMonthStatus(status);
  };

  useEffect(() => {
    getpageTitle();

    dispatch(
      loadPicker({
        url: "DiscountType",
        picker: "DiscountType",
        condition: `courseTypeId=8`,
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
        url: "Athlete",
        picker: "Athlete",
      })
    );
    dispatch(
      loadPicker({
        url: "LocationDiscount",
        picker: "LocationDiscount",
      })
    );
  }, []);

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
                <div className="card my-3">
                  <div className="card-body " style={{ padding: "10px" }}>
                    <div style={{ padding: "0.2px" }}>{monthStatus}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row-clearfix">
        <div className="col-12">
          <Form validated={validated} ref={ref} noValidate>
            {/* انتخاب کلاس ****************************************************************************************************************/}
            <div className="card planned_task">
              <div className="header my-3">
                <h2 className="text-primary">انتخاب کلاس</h2>
              </div>
              <div className="body">
                <div className="row ">
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                    <Form.Group as={Row} className="mb-3">
                      <Form.Label column sm="2">
                        ورزشکار
                      </Form.Label>
                      <Col sm="10">
                        <DataPicker
                          name="personId"
                          picker="Athlete"
                          label="ورزشکار"
                          value={fields.personId}
                          onChange={(name, value) => {
                            const genderId = pickers?.Athlete.filter((item) => {
                              return item.id == value;
                            }).map((item) => {
                              return item.genderId;
                            });
                            setFields({
                              ...fields,
                              personId: +value,
                              genderId: genderId[0],
                            });
                            dispatch(
                              loadPicker({
                                url: "ServiceField",
                                picker: "ServiceField",
                              })
                            );
                          }}
                        />
                        <Form.Control.Feedback type="invalid">
                          انتخاب ورزشکار الزامی است!
                        </Form.Control.Feedback>
                      </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3" controlId="fieldId">
                      <Form.Label column sm="2">
                        رشته
                      </Form.Label>
                      <Col sm="10">
                        <Form.Select
                          required
                          name="fieldId"
                          value={fields.fieldId}
                          className="custom-select"
                          onChange={(e) => {
                            setFields({
                              ...fields,
                              fieldId: parseInt(+e.target.value),
                            });
                            dispatch(
                              loadPicker({
                                url: "Course",
                                picker: "Course",
                                condition: `fieldId=${parseInt(
                                  +e.target.value
                                )}and gender=${fields.genderId}and type=8`,
                              })
                            );
                          }}
                        >
                          <PickerOption picker={"ServiceField"} />
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          انتخاب رشته الزامی است!
                        </Form.Control.Feedback>
                      </Col>
                    </Form.Group>
                  </div>
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12"></div>
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                    <Form.Group as={Row} className="mb-3" controlId="courseId">
                      <Form.Label column sm="2">
                        دوره
                      </Form.Label>
                      <Col sm="10">
                        <Form.Select
                          required
                          name="courseId"
                          value={fields.courseId}
                          className="custom-select"
                          onChange={(e) => {
                            setFields({
                              ...fields,
                              courseId: parseInt(+e.target.value),
                            });
                            dispatch(
                              loadPicker({
                                url: "Service",
                                picker: "Service",
                                condition: `courseId=${parseInt(
                                  +e.target.value
                                )}`,
                              })
                            );
                          }}
                        >
                          <PickerOption picker={"Course"} />
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          انتخاب دوره الزامی است!
                        </Form.Control.Feedback>
                      </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3" controlId="serviceId">
                      <Form.Label column sm="2">
                        کلاس
                      </Form.Label>
                      <Col sm="10">
                        <Form.Select
                          required
                          name="serviceId"
                          className="custom-select"
                          value={fields.serviceId}
                          onChange={async (e) => {
                            const { programResult } = await ProgramModelData(
                              parseInt(+e.target.value)
                            );
                            setProgramData(programResult);

                            const { result } = await ServiceChange(
                              parseInt(+e.target.value)
                            );
                            setFields({ ...fields, ...result });
                          }}
                        >
                          <PickerOption picker={"Service"} />
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          انتخاب کلاس الزامی است!
                        </Form.Control.Feedback>
                      </Col>
                    </Form.Group>

                    {fields.serviceId && (
                      <Form.Group as={Row} className="mb-3">
                        <Form.Label column sm="10"></Form.Label>
                        <Col sm="2">
                          <Button variant="primary" onClick={handleShow}>
                            برنامه کلاس
                          </Button>
                        </Col>
                      </Form.Group>
                    )}

                    <Modal size="xl" show={show} onHide={handleClose}>
                      <Modal.Header closeButton>
                        <Modal.Title> برنامه کلاس</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <ProgramModal programData={programData} />
                      </Modal.Body>
                      <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                          انصراف
                        </Button>
                      </Modal.Footer>
                    </Modal>
                  </div>
                </div>
              </div>
            </div>
            {/* تخفیف****************************************************************************************************************/}
            <div className="card planned_task">
              <div className="header my-3">
                <h2 className="text-primary">تخفیف</h2>
              </div>
              <div className="body">
                <div className="row ">
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="discountTypeId"
                    >
                      <Form.Label column sm="2">
                        تخفیف عمومی
                      </Form.Label>
                      <Col sm="10">
                        <Form.Select
                          name="discountTypeId"
                          className="custom-select"
                          disabled={
                            paymentTypeId == 2 ||
                            fields.paymentList?.some(
                              (payment) => payment.IsDone === true
                            )
                          }
                          value={fields.discountTypeId ?? 0}
                          onChange={async (e) => {
                            const data = {
                              price: fields.totalPrice,
                              discountTypeId: parseInt(+e.target.value),
                            };
                            const { type, result } = await DiscountChange(data);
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
                          }}
                        >
                          <PickerOption picker={"LocationDiscount"} />
                        </Form.Select>
                      </Col>
                    </Form.Group>

                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="discountPercentage"
                    >
                      <Form.Label column sm="2">
                        میزان تخفیف
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          disabled
                          name="discountPercentage"
                          value={fields.discountPercentage ?? 0}
                          className="form-control"
                        />
                      </Col>
                    </Form.Group>
                  </div>
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="discountPrice"
                    >
                      <Form.Label column sm="2">
                        مبلغ تخفیف
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          disabled
                          name="discountPrice"
                          value={fields.discountPrice ?? 0}
                          className="form-control"
                        />
                      </Col>
                    </Form.Group>
                  </div>
                </div>
              </div>
            </div>
            {/* پرداخت****************************************************************************************************************/}
            <div className="card planned_task">
              <div className="header my-3">
                <h2 className="text-primary">پرداخت</h2>
              </div>
              <div className="body">
                <div className="row ">
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="paymentTypeId"
                    >
                      <Form.Label column sm="2">
                        روش پرداخت
                      </Form.Label>
                      <Col sm="10">
                        <Form.Select
                          required
                          className="custom-select"
                          value={fields.paymentTypeId}
                          onChange={(e) => {
                            setPaymentTypeId(+e.target.value);
                          }}
                        >
                          {getPickerOptions()}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          انتخاب روش پرداخت الزامی است!
                        </Form.Control.Feedback>
                      </Col>
                    </Form.Group>

                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="totalPrice"
                    >
                      <Form.Label column sm="2">
                        مبلغ کل
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          disabled
                          name="totalPrice"
                          value={fields.totalPrice}
                          className="form-control"
                        />
                      </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3" controlId="price">
                      <Form.Label column sm="2">
                        مبلغ
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          disabled
                          name="price"
                          value={fields.price}
                          className="form-control"
                          defaultValue="100,000,000"
                        />
                      </Col>
                    </Form.Group>

                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="payablePrice"
                    >
                      <Form.Label column sm="2">
                        مبلغ قابل پرداخت
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          disabled
                          name="payablePrice"
                          className="form-control"
                          value={fields.payablePrice}
                        />
                      </Col>
                    </Form.Group>
                  </div>
                  <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                    <Form.Group
                      as={Row}
                      className="mb-3"
                      controlId="formPlaintextPassword"
                    >
                      <Form.Label column sm="2">
                        مبلغ پرداخت شده
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          disabled
                          name="payablePrice"
                          className="form-control"
                        />
                      </Col>
                    </Form.Group>

                    <Form.Group
                      as={Row}
                      name="paymentPrice"
                      alue={fields.payablePrice}
                      className="mb-3"
                      controlId="paymentPrice"
                    >
                      <Form.Label column sm="2">
                        پرداخت ها
                      </Form.Label>
                      <Col sm="10">
                        <Form.Control
                          as="textarea"
                          disabled
                          defaultValue={
                            (fields.paymentList?.length > 0
                              ? "پرداخت اعتباری: "
                              : "") +
                            fields.paymentList
                              ?.map((item) => item.paymentPrice)
                              .join("\n")
                          }
                          style={{ height: "70px" }}
                          className="form-control"
                        />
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

                  const { result, type, id } = await InsertItem(data, navigate);
                  if (type == 0) {
                    navigate(`/AthleteServicePrint/${id}`);
                  }
                  setFields({ ...fields, ...result });
                }}
              >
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
  );
};

export default AthleteServiceRegistration;
