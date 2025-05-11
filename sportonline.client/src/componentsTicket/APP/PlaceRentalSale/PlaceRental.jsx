import "./CardStyle.css";
import "../picker/Currency.css";
import moment from "moment-jalaali";
import { FaTrash } from "react-icons/fa";
import { loadPicker } from "../picker/pickerSlice";
import { useEffect, useRef, useState } from "react";
import PickerOption from "../picker/PickerOption";
import { useDispatch, useSelector } from "react-redux";
import BootstrapTable from "react-bootstrap-table-next";
import { Button, Col, Form, Row } from "react-bootstrap";
import {
  getCalendarSource,
  GetContractNumber,
  insert,
  CalculateContractPrice,
  GetContract,
  DiscountChange,
} from "./PlaceRentalFunctions";
import { useNavigate } from "react-router-dom";
import { showMessage } from "../service/utilitys";
import { DataPicker } from "../../../frameworkTicket/DataPicker";

moment.locale("fa");
moment.loadPersian({ dialect: "persian-modern" });

const PlaceRental = () => {
  const ref = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [next, setNext] = useState(false);
  const [sumPrice, setSumPrice] = useState(0);
  const [validated, setValidated] = useState(false);
  const [contractData, setContractData] = useState({});
  const [selectedCells, setSelectedCells] = useState({});
  const [paymentTypeId, setPaymentTypeId] = useState(null);

  const [calendarSource, setCalendarSource] = useState([]);
  const [showContract, setShowContract] = useState(false);

  const { pickers } = useSelector((state) => state.pickerReducer);
  const [data, setData] = useState({
    paymentList: [],
    placeId: null,
    placeTitle: "",
    contractNumber: null,
    personId: null,
    post: null,
    fieldId: null,
    capacity: null,
    price: 0,
    organizationDiscountId: null,
    discountPercentage: 0,
    discountPrice: 0,
    paymentTypeId: null,
    payablePrice: null,
    paidPrice: null,
  });

  const formIsValid = () => {
    var form = ref?.current;
    if (form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };

  const ContractNumber = async () => {
    const { result } = await GetContractNumber();
    setData((prev) => ({
      ...prev,
      contractNumber: result,
    }));
  };

  useEffect(() => {
    ContractNumber();

    dispatch(
      loadPicker({
        url: "Person",
        picker: "Person",
      })
    );
    dispatch(
      loadPicker({
        url: "Field",
        picker: "Field",
      })
    );
    dispatch(
      loadPicker({
        url: "RentalDiscountLetter",
        picker: "RentalDiscountLetter",
      })
    );
    dispatch(
      loadPicker({
        url: "PaymentType",
        picker: "PaymentType",
      })
    );
  }, []);

  const getUniqueDates = (data) => {
    const dates = data.map((item) => item.currentDate);
    const uniqueDates = [...new Set(dates)].sort(
      (a, b) => new Date(a) - new Date(b)
    );
    return uniqueDates;
  };

  const getUniqueTimes = (data) => {
    const times = data.map((item) => item.time);
    return [...new Set(times)];
  };
  const nextStep = async () => {
    const input = {
      price: sumPrice,
      capacity: data.capacity,
      placeTitle: data.placeTitle,
      organizationDiscountId: data.organizationDiscountId,
    };
    const { result } = await CalculateContractPrice(input);
    setData((prev) => ({
      ...prev,
      totalPrice: result.totalPrice,
      price: result.price,
      paidPrice: result.paidPrice,
      payablePrice: result.payablePrice,
      discountPrice: result.discountPrice ?? 0,
      discountPercentage: result.discountPercentage ?? 0,
    }));
  };

  const CalendarTable = () => {
    const scrollContainerRef = useRef(null);

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        localStorage.setItem(
          "scrollPosition",
          scrollContainerRef.current.scrollLeft
        );
      }
    };

    useEffect(() => {
      const savedScrollPosition = localStorage.getItem("scrollPosition");
      if (scrollContainerRef.current && savedScrollPosition) {
        scrollContainerRef.current.scrollLeft = parseInt(
          savedScrollPosition,
          10
        );
      }
    }, []);

    useEffect(() => {
      const total = Object.values(selectedCells).reduce(
        (acc, slot) => acc + (slot?.price || 0),
        0
      );
      if (total === 0) setNext(false);
      setSumPrice(total);
    }, [selectedCells]);

    const uniqueDates = getUniqueDates(calendarSource);
    const uniqueTimes = getUniqueTimes(calendarSource);

    const columns = [
      {
        dataField: "time",
        text: "ساعت شروع",
        headerAlign: "center",
        align: "center",
      },
    ];

    uniqueDates.forEach((date, idx) => {
      const persianDate = moment(date).format("dddd jDD jMMMM");

      columns.push({
        dataField: `date_${idx + 1}`,
        text: persianDate,
        headerAlign: "center",
        align: "center",
        formatter: (cell, row) => {
          const slot = calendarSource.find(
            (item) => item.currentDate === date && item.time === row.time
          );
          const isSelected = selectedCells[`${date}_${row.time}`];
          const style =
            slot && slot.isUsed
              ? { color: "red" }
              : isSelected
              ? { color: "limeGreen" }
              : {};

          return <span style={style}> {cell} </span>;
        },
        events: {
          onClick: (e, column, columnIndex, row) => {
            const slot = calendarSource.find(
              (item) => item.currentDate === date && item.time === row.time
            );
            const cellKey = `${date}_${row.time}`;

            if (slot && !slot.isUsed && !showContract && !next) {
              setSelectedCells((prevSelectedCells) => {
                if (prevSelectedCells[cellKey]) {
                  handleDeleteSlot(cellKey);
                  const updatedSelectedCells = { ...prevSelectedCells };
                  delete updatedSelectedCells[cellKey];
                  return updatedSelectedCells;
                } else {
                  return {
                    ...prevSelectedCells,
                    [cellKey]: slot,
                  };
                }
              });
              if (next && selectedCells.length > 0) {
                nextStep();
              }
            }
          },
          onMouseEnter: (e, column, columnIndex, row) => {
            const slot = calendarSource.find(
              (item) => item.currentDate === date && item.time === row.time
            );
            const cellKey = `${date}_${row.time}`;
            if (
              slot &&
              !slot.isUsed &&
              !selectedCells[cellKey] &&
              !showContract &&
              !next
            ) {
              e.currentTarget.style.backgroundColor = "limeGreen";
            }
          },
          onMouseLeave: (e, column, columnIndex, row) => {
            const slot = calendarSource.find(
              (item) => item.currentDate === date && item.time === row.time
            );
            const cellKey = `${date}_${row.time}`;
            if (
              slot &&
              !slot.isUsed &&
              !selectedCells[cellKey] &&
              !showContract &&
              !next
            ) {
              e.currentTarget.style.backgroundColor = "";
            }
          },
        },
      });
    });

    const rows = uniqueTimes.map((time) => {
      const row = { time };

      uniqueDates.forEach((date, idx) => {
        const slot = calendarSource.find(
          (item) => item.currentDate === date && item.time === time
        );
        row[`date_${idx + 1}`] = slot ? `${slot.title}\n${slot.price}` : "";
      });

      return row;
    });

    const handleDeleteSlot = (key) => {
      setSelectedCells((prevSelectedCells) => {
        const newSelectedCells = { ...prevSelectedCells };
        delete newSelectedCells[key];
        return newSelectedCells;
      });
    };

    return (
      <div>
        <div
          ref={scrollContainerRef}
          style={{ overflowX: "auto", maxWidth: "100%" }}
          onScroll={handleScroll}
        >
          <BootstrapTable
            keyField="time"
            data={rows}
            columns={columns}
            bordered={true}
          />
        </div>
        <div>
          <h4 className="mb-3 mt-5">
            سانس های انتخاب شده: {Object.entries(selectedCells).length}
          </h4>
          <div className="card-container">
            {Object.entries(selectedCells).map(([key, slot]) => {
              if (slot) {
                return (
                  <div key={key} className="card planned-task">
                    <div className="card-header">
                      <h5>{slot.dayTitle}</h5>
                      <FaTrash
                        className="trash-icon"
                        onClick={() => handleDeleteSlot(key)}
                        title="Delete slot"
                        hidden={showContract || next}
                      />
                    </div>
                    <div className="card-body">
                      <p>
                        <strong>مبلغ:</strong>
                        {slot.price?.toLocaleString("fa-IR")} ریال
                      </p>
                      <p>
                        <strong>ساعت شروع:</strong> {slot.startTime}
                      </p>
                      <p>
                        <strong>ساعت پایان:</strong> {slot.finishTime}
                      </p>
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container-fluid ">
      <div className="block-header">
        <div className="row clearfix ">
          <div className="col-md-12 col-sm-12">
            <div className="card planned_task">
              <div className="header">
                <h2>اجاره سالن</h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row-clearfix">
        <div className="col-12">
          <Form ref={ref} noValidate validated={validated}>
            <div className="card planned_task">
              <div className="body">
                <Row>
                  <Col lg={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>شماره قرارداد</Form.Label>
                      <Form.Control
                        name="contractNumber"
                        value={data?.contractNumber}
                        disabled
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3">
                      <Form.Label> سمت </Form.Label>
                      <Form.Control
                        name="post"
                        value={data?.post}
                        disabled={showContract || next}
                        required
                        onChange={async (e) => {
                          const { value } = e.target;
                          setData((prev) => ({
                            ...prev,
                            post: value,
                          }));
                        }}
                      />
                    </Form.Group>
                  </Col>

                  <Col lg={6}>
                    {" "}
                    <Form.Group className="mb-3">
                      <Form.Label>بهره بردار</Form.Label>
                      <Form.Select
                        className="custom-select"
                        name="personId"
                        required
                        disabled={showContract || next}
                        value={data?.personId}
                        onChange={async (e) => {
                          const { value } = e.target;
                          setData((prev) => ({
                            ...prev,
                            personId: parseInt(value),
                          }));
                        }}
                      >
                        <PickerOption picker="Person" />
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        انتخاب بهره بردار الزامی است!
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3">
                      <Form.Label> رشته</Form.Label>
                      <Form.Select
                        className="custom-select"
                        name="fieldId"
                        required
                        disabled={showContract || next}
                        value={data?.fieldId}
                        onChange={(e) => {
                          setNext(false);
                          setSelectedCells({});
                          dispatch(
                            loadPicker({
                              url: "Place",
                              picker: "Place",
                            })
                          );
                          const { value } = e.target;
                          const fieldTitle = pickers?.Field.filter((item) => {
                            return item.id == parseInt(value);
                          }).map((item) => {
                            const title = item.title;
                            return { title };
                          });
                          setData((prev) => ({
                            ...prev,
                            fieldId: parseInt(value),
                            fieldTitle: fieldTitle[0].title,
                          }));
                        }}
                      >
                        <PickerOption picker="Field" />
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        انتخاب رشته الزامی است!
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>مکان</Form.Label>
                      <Form.Select
                        className="custom-select"
                        name="placeId"
                        disabled={showContract || next}
                        required
                        value={data?.placeId}
                        onChange={async (e) => {
                          setNext(false);
                          setSelectedCells({});
                          const { value } = e.target;
                          const placeTitle = pickers?.Place.filter((item) => {
                            return item.id == parseInt(value);
                          }).map((item) => {
                            const title = item.title;
                            return { title };
                          });

                          setData((prev) => ({
                            ...prev,
                            placeId: parseInt(value),
                            placeTitle: placeTitle[0].title,
                          }));
                        }}
                      >
                        <PickerOption picker="Place" />
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        انتخاب مکان الزامی است!
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3}>
                    <Form.Group className="mb-3">
                      <Form.Label> تعداد اعضا</Form.Label>
                      <Form.Control
                        name="capacity"
                        required
                        type="number"
                        disabled={showContract || next}
                        inputMode="numeric"
                        min="1"
                        step="1"
                        value={data?.capacity}
                        onChange={(e) => {
                          const { value } = e.target;
                          setData((prev) => ({
                            ...prev,
                            capacity: +parseInt(value),
                          }));
                        }}
                        onBlur={() => {
                          setNext(false);
                          setSelectedCells({});
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        انتخاب تعداد اعضا الزامی است!
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3}>
                    <Button
                      className="my-4"
                      style={{ width: "100%" }}
                      onClick={async () => {
                        if (!data.capacity > 0) {
                          showMessage(2, "لطفا تعداد اعضا را مشخص کنید.");
                          return;
                        }

                        const { result } = await getCalendarSource(
                          data.placeId
                        );
                        setCalendarSource(result);
                      }}
                    >
                      <i class="fa fa-check" aria-hidden="true"></i>
                      جستجو
                    </Button>
                  </Col>
                </Row>
              </div>
            </div>
            {/* ***************************************************************************************************************/}
            <div className="card planned_task">
              <div className="header mt-5 mb-1">
                <h2 className=" text-secondary">انتخاب سانس</h2>
              </div>
              <div className="body">
                {calendarSource && calendarSource.length !== 0 && (
                  <div className="row ">
                    <div className="col-lg-12 col-xl-12 col-md-12 col-sm-12">
                      <CalendarTable />
                    </div>
                    <Button
                      className="my-4"
                      disabled={sumPrice === 0}
                      hidden={showContract}
                      style={{ width: "100%" }}
                      onClick={async () => {
                        setNext(true);
                        new Promise((resolve) => setTimeout(resolve, 0));
                        nextStep();
                      }}
                    >
                      <i class="fa fa-check" aria-hidden="true"></i>
                      تایید
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* تخفیف****************************************************************************************************************/}
            {next && (
              <div className="card planned_task">
                <div className="header mt-5 mb-1">
                  <h2 className=" text-secondary">تخفیف</h2>
                </div>
                <div className="body">
                  <div className="row ">
                    <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                      <Form.Group className="mb-3">
                        <Form.Label> نامه تخفیف </Form.Label>
                        <Form.Select
                          className="custom-select"
                          name="organizationDiscountId"
                          disabled={
                            paymentTypeId === 2 ||
                            data.paymentList?.some(
                              (payment) => payment.paymentTypeId === 2
                            ) ||
                            showContract
                          }
                          value={data?.organizationDiscountId}
                          onChange={async (e) => {
                            const input = {
                              price: data.totalPrice,
                              organizationDiscountId: parseInt(+e.target.value),
                            };
                            const { type, result } = await DiscountChange(
                              input
                            );
                            if (type === 0) {
                              setData({
                                ...data,
                                price: result.price,
                                payablePrice: result.payablePrice,
                                discountPrice: result.discountPrice,
                                organizationDiscountId:
                                  result.organizationDiscountId,
                                discountPercentage: result.discountPercentage,
                              });
                            } else {
                              setData({
                                ...data,
                                organizationDiscountId: parseInt(
                                  +e.target.value
                                ),
                              });
                            }
                          }}
                        >
                          <PickerOption picker="RentalDiscountLetter" />
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label> میزان تخفیف</Form.Label>
                        <Form.Control
                          disabled
                          name="discountPercentage"
                          value={data.discountPercentage}
                          className="form-control"
                        />
                      </Form.Group>
                    </div>

                    <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                      <Form.Group className="mb-3">
                        <Form.Label> مبلغ تخفیف </Form.Label>
                        <Form.Control
                          disabled
                          name="discountPrice"
                          value={data.discountPrice}
                          className="form-control"
                        />
                      </Form.Group>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/* پرداخت****************************************************************************************************************/}
            {next && sumPrice > 0 && (
              <div className="card planned_task">
                <div className="header mt-5 mb-1">
                  <h2 className=" text-secondary">پرداخت</h2>
                </div>
                <div className="body">
                  <div className="row ">
                    <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                      <Form.Group className="mb-3">
                        <Form.Label> روش پرداخت </Form.Label>
                        <Form.Select
                          className="custom-select"
                          name="paymentTypeId"
                          disabled={showContract}
                          value={data.paymentTypeId}
                          onChange={async (e) => {
                            const { value } = e.target;
                            const paymentTypeTitle =
                              pickers?.PaymentType.filter((item) => {
                                return item.id == parseInt(value);
                              }).map((item) => {
                                const title = item.title;
                                return { title };
                              });
                            setPaymentTypeId(+e.target.value);
                            setData((prev) => ({
                              ...prev,
                              paymentTypeId: parseInt(value),
                              paymentTypeTitle: paymentTypeTitle[0].title,
                            }));
                          }}
                        >
                          <PickerOption picker="PaymentType" />
                        </Form.Select>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label> مبلغ کل</Form.Label>
                        <div className="input-with-currency">
                          <Form.Control
                            name="totalPrice"
                            value={data.totalPrice}
                            disabled
                          />
                          <span className="currency-text">ریال</span>
                        </div>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label> مبلغ </Form.Label>
                        <div className="input-with-currency">
                          <Form.Control
                            name="price"
                            value={data.price}
                            disabled
                          />
                          <span className="currency-text">ریال</span>
                        </div>
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label> مبلغ قابل پرداخت </Form.Label>
                        <Form.Control
                          disabled
                          name="payablePrice"
                          className="form-control"
                          value={data.payablePrice}
                        />
                      </Form.Group>
                    </div>
                    <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
                      <Form.Group className="mb-3">
                        <Form.Label> مبلغ پرداخت شده </Form.Label>
                        <Form.Control
                          disabled
                          name="paidPrice"
                          value={data.paidPrice}
                          className="form-control"
                        />
                      </Form.Group>

                      <Form.Group
                        name="paymentPrice"
                        value={data.payablePrice}
                        className="mb-3"
                        controlId="paymentPrice"
                      >
                        <Form.Label>پرداخت ها</Form.Label>
                        <Form.Control
                          as="textarea"
                          disabled
                          defaultValue={
                            (data.paymentList?.length > 0
                              ? "پرداخت اعتباری: "
                              : "") +
                            data.paymentList
                              ?.map((item) => item.paymentPrice)
                              .join("\n")
                          }
                          style={{ height: "70px" }}
                          className="form-control"
                        />
                      </Form.Group>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Form>

          <Row className="align-items-center">
            <Col lg={6}>
              {next && sumPrice > 0 && (
                <Button
                  className="my-4 "
                  disabled={
                    !data.paymentTypeId || sumPrice === 0 || showContract
                  }
                  style={{ width: "100%" }}
                  onClick={async () => {
                    if (!formIsValid()) return;
                    const slot = Object.entries(selectedCells).map(
                      ([key, slot]) => {
                        if (slot) {
                          return slot;
                        }
                        return null;
                      }
                    );

                    const list = [...data.paymentList];
                    const item = {
                      idDone: false,
                      isCredit: false,
                      paymentPrice: data.payablePrice,
                      paymentTypeId: paymentTypeId,
                    };
                    list.push(item);
                    await new Promise((resolve) => setTimeout(resolve, 0));
                    const { result, id } = await insert({
                      ...data,
                      sessions: slot,
                      paymentList: list,
                    });
                    if (result === 0) {
                      setData((prev) => ({
                        ...prev,
                        id: id,
                      }));
                      const contractParams = {
                        post: data.post,
                        price: data.price,
                        sumPrice: sumPrice,
                        personId: data.personId,
                        memberCount: data.capacity,
                        pLaceTitle: data.placeTitle,
                        fieldTitle: data.fieldTitle,
                        paymentTypeTitle: data.paymentTypeTitle,
                        sessionCount: Object.entries(selectedCells).length,
                      };
                      const { result, type } = await GetContract(
                        contractParams
                      );
                      if (type === 0) {
                        const entries = Object.entries(selectedCells);
                        const firstEntry = entries[0];
                        const lastEntry = entries[entries.length - 1];
                        setContractData((prev) => ({
                          ...prev,
                          content1: result.content1,
                          content2: result.content2,
                          content3: result.content3,
                          fromDate: moment(
                            new Date(firstEntry[1].currentDate)
                          ).format("jYYYY/jMM/jDD"),
                          toDate: moment(
                            new Date(lastEntry[1].currentDate)
                          ).format("jYYYY/jMM/jDD"),
                        }));
                        setShowContract(true);
                      }
                    }
                  }}
                >
                  <i class="fa fa-check" aria-hidden="true"></i>
                  ثبت
                </Button>
              )}
            </Col>
            <Col lg={6}>
              {next && sumPrice > 0 && (
                <Button
                  className="my-4"
                  style={{ width: "100%" }}
                  disabled={!data.id}
                  variant="outline-info"
                  onClick={() => navigate(`/PlaceRentalPrint/${data.id}`)}
                >
                  <i className="fa fa-check" aria-hidden="true"></i>
                  چاپ قرارداد
                </Button>
              )}
            </Col>
          </Row>

          {showContract && (
            <div className="card planned_task">
              <div className="header mt-5 mb-1">
                <h2 className=" text-secondary">پیش نمایش قرارداد</h2>
              </div>
              <div className="body">
                <div className="row ">
                  <div className="col-xl-12 col-md-12 col-sm-12">
                    <h4 className="text-center text-dark ">بسمه تعالی</h4>
                    <h5 className="text-center text-dark ">
                      {" "}
                      پیش نمایش توافق نامه
                    </h5>
                    <div
                      className="text-dark "
                      style={{ fontSize: "20px", marginTop: "80px" }}
                    >
                      {contractData.content1}{" "}
                    </div>

                    <div
                      className="text-dark "
                      style={{ fontSize: "24px", marginTop: "40px" }}
                    >
                      ماده 1 : موضوع توافقنامه
                    </div>

                    <div
                      className="text-dark "
                      style={{ fontSize: "20px", marginTop: "15px" }}
                    >
                      {contractData.content2}
                    </div>

                    <div
                      className="text-dark "
                      style={{ fontSize: "24px", marginTop: "40px" }}
                    >
                      ماده 2 : مدت توافقنامه
                    </div>
                    <div
                      className="text-dark "
                      style={{ fontSize: "20px", marginTop: "15px" }}
                    >
                      از تاریخ : {contractData.fromDate} تا تاریخ :{" "}
                      {contractData.toDate}
                    </div>
                    <div
                      className="text-dark "
                      style={{ fontSize: "24px", marginTop: "40px" }}
                    >
                      ماده 3 : مبلغ قرارداد
                    </div>

                    <div
                      className="text-dark "
                      style={{ fontSize: "20px", marginTop: "15px" }}
                    >
                      {contractData.content3}
                    </div>

                    <div
                      className="text-red text-center "
                      style={{ fontSize: "20px", marginTop: "30px" }}
                    >
                      متن فوق به منزله پیش نمایش قرارداد می باشد و فاقد هر گونه
                      ارزش می باشد.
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
export default PlaceRental;
