import React, { useState, useEffect } from "react";
import {
  Accordion,
  Button,
  Card,
  Col,
  Container,
  Form,
  FormGroup,
  FormLabel,
  FormSelect,
  Image,
  InputGroup,
  Carousel,
  Row,
  Spinner,
  Table,
  Tab,
  Tabs,
} from "react-bootstrap";
import Select from "react-select";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import axios from "axios";
import { useParams } from "react-router-dom";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "./Header";
import ModalContainer from "./ModalContainer";
import LoadMap from "./Map";
import { useSelector, useDispatch } from "react-redux";

import useCallApi from "../Hooks/useCallApi";
import {
  getComplexAssets,
  getComplexByFilter,
  getComplexById,
  getComplexField,
} from "../APP/Api/services";
import modalHolder, { modalData } from "../APP/slice/modalSlie";
import HeaderSection from "./HeaderSection";
function CardDetails() {
  const [show, setShow] = useState(false);

  const [sessions, setSessions] = useState([]);

  const [tableData, setTableData] = useState({});
  const [searching, setSearching] = useState(false);
  const [data, setData] = useState({
    gender: null,
    fieldId: null,
  });
  const handleClose = () => {
    setShow(false);
  };
  const { id } = useParams();

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getComplexById(id));
    dispatch(getComplexAssets(id));
  }, []);
  const { details, detailsLoading, assets, sportFields, isLoading, allData } =
    useSelector((state) => state.complex);

  const getSessionTimeResultByDate = async () => {
    try {
      setSearching(true);
      await axios
        .post(
          `getcomplex/GetSessionTimeResultByDate`,
          {
            complexId: id,
            gender: data.gender,
            fieldId: data.fieldId,
            fromDate: data.fromDate,
          },
          {
            headers: {
              Authorization: JSON.parse(localStorage.getItem("apiToken")),
            },
          }
        )
        .then((res) => {
          setSearching(false);
          setSessions(res.data.resultData.result);
        });
    } catch (error) {
      setSearching(false);
    }
  };

  const carouselItems = [
    {
      id: 1,
      title: "Image 1",
      image: require("../assets/images/5.JPG"),
    },
    {
      id: 2,
      title: "Image 2",
      image: require("../assets/images/arashe miresmaili (39).JPG"),
    },
    {
      id: 3,
      title: "Image 3",
      image: require("../assets/images/SAED7950.JPG"),
    },
  ];

  // Array of gallery images
  const galleryImages = [
    require("../assets/images/5.JPG"),
    require("../assets/images/kazemi.jpg"),
    require("../assets/images/football_soccer_ball_lawn_122654_2560x1080.jpg"),
  ];

  return (
    <>
      <HeaderSection />
      <Container fluid style={{ marginTop: "100px" }}>
        <Row>
          <Col lg={11} className="mx-auto">
            <Row>
              {/*<Col md={6}>*/}
              {/*  <>*/}
              {/*    <div>*/}
              {/*      <Carousel>*/}
              {/*        {carouselItems.map((item) => (*/}
              {/*          <Carousel.Item key={item.id}>*/}
              {/*            <img*/}
              {/*              className="d-block w-100 carousel-image"*/}
              {/*              src={item.image}*/}
              {/*              alt={item.title}*/}
              {/*              style={{*/}
              {/*                objectFit: "cover",*/}
              {/*                height: "400px",*/}
              {/*              }}*/}
              {/*            />*/}
              {/*          </Carousel.Item>*/}
              {/*        ))}*/}
              {/*      </Carousel>*/}
              {/*      <Row>*/}
              {/*        {galleryImages.map((image, index) => (*/}
              {/*          <Col key={index} sm={4}>*/}
              {/*            <img className="img-thumbnail gallery-image" src={image} alt={`Gallery ${index + 1}`} />*/}
              {/*          </Col>*/}
              {/*        ))}*/}
              {/*      </Row>*/}
              {/*    </div>*/}
              {/*  </>*/}
              {/*</Col>*/}
              <Col md={6}>
                <Card className="card-big ">
                  <Card.Body>
                    <Row>
                      <Col>
                        {/* <LocationPin panelId="mapPanel" pointerId="mapPointer" location={location} /> */}
                        <LoadMap
                          panelId="mapPanel"
                          pointerId="mapPointer"
                          location={details?.location}
                        />
                        {/* <Iframe
        url={url}
        width="100%"
        height="450px"
        id="myMap"
        display="initial"
        position="relative"
      /> */}
                      </Col>
                    </Row>
                    <Row>
                      <Col style={{ textAlign: "center" }}>
                        <Row style={{ textAlign: "center", fontSize: "13px" }}>
                          <Col>
                            <FontAwesomeIcon
                              icon={solid.faPrint}
                              size="lg"
                              style={{ color: "orange", marginLeft: "5px" }}
                            />
                            <span>بدون نیاز به چاپ بلیت </span>
                          </Col>

                          <Row></Row>
                        </Row>
                      </Col>
                      {/* <Col>
                        <Row style={{ textAlign: 'center' }}>
                          <FontAwesomeIcon
                            icon={solid.faCreditCard}
                            size="lg"
                            style={{ color: 'red' }}
                          />
                        </Row>
                        <Row style={{ textAlign: 'center', fontSize: '13px' }}>
                          قابلیت کنسل کردن بلیت{' '}
                        </Row>
                      </Col> */}
                      <Col style={{ textAlign: "center" }}>
                        <Row style={{ textAlign: "center", fontSize: "13px" }}>
                          <Col>
                            <FontAwesomeIcon
                              icon={solid.faGift}
                              size="lg"
                              style={{ color: "green", marginLeft: "5px" }}
                            />{" "}
                            <span>بهره‌مندی از تخفیف‌های ویژه </span>
                          </Col>
                        </Row>
                      </Col>
                      <Col>
                        <Row style={{ textAlign: "center", fontSize: "13px" }}>
                          <Col>
                            <FontAwesomeIcon
                              icon={solid.faUserClock}
                              size="lg"
                              style={{ color: "blue", marginLeft: "5px" }}
                            />{" "}
                            <span>صرفه جویی در زمان و دسترسی آسان </span>
                          </Col>
                        </Row>
                        <Row style={{ textAlign: "center", fontSize: "13px" }}>
                          {" "}
                        </Row>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
            <Row>
              <Col>
                <Card className=" pb-3 mt-2" style={{ border: "none" }}>
                  <Card.Body>
                    <Tabs
                      defaultActiveKey="1"
                      id="uncontrolled-tab-example"
                      className="mb-3"
                    >
                      <Tab eventKey="1" title="توضیحات">
                        <>
                          <Row>
                            <Col>
                              <strong> نام مجموعه: {""}</strong>{" "}
                              {detailsLoading && (
                                <Spinner variant="danger" size="sm" />
                              )}
                              {details?.title}
                            </Col>
                          </Row>
                          <Row>
                            <Col>
                              <span>
                                {/* <FontAwesomeIcon
                        icon={solid.faMapLocation}
                        size="lg"
                      />{' '} */}
                              </span>
                              <strong> آدرس: {""}</strong>{" "}
                              {detailsLoading && (
                                <Spinner variant="danger" size="sm" />
                              )}{" "}
                              {details?.address}
                            </Col>
                          </Row>
                          <Row>
                            <Col>
                              <span>
                                {/* <FontAwesomeIcon
                        icon={solid.faPhone}
                        size="lg"
                      />{' '} */}
                              </span>
                              <strong> تلفن مجموعه: {""}</strong>{" "}
                              {detailsLoading && (
                                <Spinner variant="danger" size="sm" />
                              )}
                              {details?.phone}
                            </Col>
                          </Row>
                          <Row>
                            <Col>
                              <span>
                                {/* <FontAwesomeIcon
                        icon={solid.faGroupArrowsRotate}
                        size="lg"
                      />{' '} */}
                              </span>
                              <strong> نوع مجموعه: {""}</strong>{" "}
                              {detailsLoading && (
                                <Spinner variant="danger" size="sm" />
                              )}
                              {details?.usage === "هردو" ? (
                                <>چند منظوره</>
                              ) : (
                                details?.usage
                              )}
                            </Col>
                          </Row>
                        </>
                      </Tab>
                      <Tab eventKey="2" title="امکانات">
                        <>
                          {assets?.map((item) => {
                            return (
                              <Row>
                                <Col>
                                  <strong>
                                    {" "}
                                    <FontAwesomeIcon
                                      icon={solid.faCheckCircle}
                                      style={{
                                        marginLeft: "5px",
                                        color: "green",
                                      }}
                                    />{" "}
                                    {""}
                                  </strong>{" "}
                                  {item.title}
                                </Col>
                              </Row>
                            );
                          })}
                        </>
                        {/* {assets?.map((item) => {
                          return <p>ok</p>;
                        })} */}
                      </Tab>
                    </Tabs>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
            <Row>
              <Col>
                <Card className="card-big ">
                  <Card.Body>
                    <div className="header-section">
                      <h2 style={{ color: "rgb(92 86 86)" }}>
                        {" "}
                        جهت مشاهده سانس جنسیت و رشته را انتخاب نمائید ...
                      </h2>
                    </div>
                    <Row>
                      <Col lg={3} md={3} sm={12}>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                          <Form.Label>
                            {" "}
                            <FontAwesomeIcon
                              style={{ color: "red" }}
                              icon={solid.faUserAlt}
                            />{" "}
                            جنسیت
                          </Form.Label>
                          <Form.Select
                            type="email"
                            placeholder="Enter email"
                            onChange={(e) => {
                              setData((p) => {
                                const temp = {
                                  ...p,
                                  gender: parseInt(e.target.value),
                                };
                                return temp;
                              });
                              setTimeout(() => {
                                dispatch(
                                  getComplexField({
                                    value: parseInt(e.target.value),
                                    id: id,
                                  })
                                );
                              }, 300);

                            }}
                          >
                            <option value={null}> انتخاب کنید...</option>

                            <option value={214}> مرد</option>
                            <option value={215}> زن</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>

                      <Col lg={3} md={3} sm={12}>
                        {" "}
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                          <Form.Label>
                            {" "}
                            <FontAwesomeIcon
                              style={{ color: "blue" }}
                              icon={solid.faFutbol}
                            />{" "}
                            رشته
                          </Form.Label>
                          <Select
                            isLoading={isLoading}
                            placeholder={
                              isLoading ? "   ..." : "   انتخاب کنید  "
                            }
                            options={sportFields}
                            onChange={(selectedOptions) => {
                              console.log(data);
                              setData((p) => {
                                const temp = { ...p };

                                return {
                                  ...temp,
                                  fieldId: selectedOptions.value,
                                };
                              });
                            }}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={3} md={3} sm={12}>
                        <Form.Group className="mb-3" controlId="date">
                          <Form.Label>
                            {" "}
                            <FontAwesomeIcon
                              style={{ color: "yellowgreen" }}
                              icon={solid.faCalendarDays}
                            />{" "}
                            تاریخ{" "}
                          </Form.Label>
                          <InputGroup>
                            <DatePicker
                              name="date"
                              calendar={persian}
                              containerClassName="form-control"
                              inputClass="form-control text-dark"
                              required
                              locale={persian_fa}
                              onChange={(value) => {
                                setData((p) => {
                                  const temp = { ...p };

                                  return {
                                    ...temp,
                                    fromDate: value.toDate().toISOString(),
                                  };
                                });
                              }}
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                      <Col lg={3} md={3} sm={12} className="mt-3">
                        <Button
                          className="mt-3"
                          variant="outline-primary"
                          style={{ width: "100%" }}
                          onClick={() => {
                            getSessionTimeResultByDate();
                          }}
                        >
                          {searching ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                              />
                            </>
                          ) : (
                            <>جستجو</>
                          )}
                        </Button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Row>
              <Col>
                <Card className="card-big ">
                  <Card.Body>
                    <div className="header-section">
                      <h2> سانس ها</h2>
                    </div>
                    <Accordion
                      activeKey={data.gender == 215 ? ["0"] : ["1"]}
                      flush
                    >
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <Button
                            style={{
                              fontWeight: "bold",
                              fontSize: "19px",
                              border: "1px solid #c10c60",
                              padding: "6px",
                              borderRadius: "5px",
                              backgroundColor: "#c10c60",
                              color: "white",
                            }}
                          >
                            <span
                              style={{
                                fontWeight: "bold",

                                fontSize: "19px",
                                border: "1px solid #c10c60",
                                padding: "6px",
                                borderRadius: "5px",
                                backgroundColor: "#c10c60",
                                color: "white",
                              }}
                            >
                              <FontAwesomeIcon
                                icon={solid.faFemale}
                                size="lg"
                              />{" "}
                            </span>
                          </Button>

                          <span
                            style={{
                              fontWeight: "bold",
                              marginRight: "0.8rem",
                              fontSize: "19px",
                            }}
                          >
                            بانوان
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <div>
                            <Table hidden={data.gender == 214} responsive>
                              <thead style={{ textAlign: "center" }}>
                                <tr>
                                  <th style={{ textAlign: "center" }}>روز</th>
                                  <th style={{ textAlign: "center" }}>
                                    زمان شروع و پایان
                                  </th>
                                  <th style={{ textAlign: "center" }}> قیمت</th>
                                  <th style={{ textAlign: "center" }}>
                                    {" "}
                                    ظرفیت باقیمانده
                                  </th>
                                  <th style={{ textAlign: "center" }}> خرید</th>
                                </tr>
                              </thead>
                              <tbody style={{ textAlign: "center" }}>
                                {sessions?.map((data, index) => {
                                  return (
                                    <tr>
                                      <td style={{ textAlign: "center" }}>
                                        <div
                                          className="date women"
                                          style={{ textAlign: "center" }}
                                        >
                                          <label
                                            className="date"
                                            style={{
                                              backgroundColor: "#f60192",
                                              color: "white",
                                              padding: "5px 20px",
                                              borderRadius: "10px",
                                            }}
                                          >
                                            {}
                                            {data.persianFinishDate
                                              .replace(/,\s*\d+$/, "")
                                              .split(",")
                                              .map((item, index) => (
                                                <p
                                                  style={{
                                                    textAlign: "center",
                                                  }}
                                                  key={index}
                                                >
                                                  {item.trim()}
                                                </p>
                                              ))}
                                          </label>
                                        </div>
                                      </td>
                                      <td style={{ textAlign: "center" }}>
                                        <div
                                          className="date women"
                                          style={{ textAlign: "center" }}
                                        >
                                          <label
                                            className="date"
                                            style={{ padding: "25px 20px" }}
                                          >
                                            <div
                                              className="time-range"
                                              style={{
                                                display: "flex",
                                                alignItems: "center",
                                                textAlign: "center",
                                              }}
                                            >
                                              <span>
                                                {" "}
                                                {data.persianStartTime.toLocaleString(
                                                  "fa"
                                                )}
                                              </span>
                                              <span
                                                className="vertical-line"
                                                style={{ margin: "0 10px" }}
                                              >
                                                الی
                                              </span>
                                              <span>
                                                {" "}
                                                {data.persianFinishTime.toLocaleString(
                                                  "fa"
                                                )}
                                              </span>
                                            </div>
                                          </label>
                                        </div>
                                      </td>
                                      <td style={{ textAlign: "center" }}>
                                        <div
                                          className="date women"
                                          style={{
                                            textAlign: "center",
                                            backgroundColor: "#f3f3f4",
                                          }}
                                        >
                                          <label
                                            className="date"
                                            style={{ padding: "25px 20px" }}
                                          >
                                            <div
                                              className="time-range"
                                              style={{
                                                display: "flex",
                                                alignItems: "center",
                                                textAlign: "center",
                                              }}
                                            >
                                              <span>
                                                {" "}
                                                {data.price.toLocaleString(
                                                  "fa-IR"
                                                )}
                                                {""}ریال
                                              </span>
                                            </div>
                                          </label>
                                        </div>
                                      </td>
                                      <td style={{ textAlign: "center" }}>
                                        {" "}
                                        {data.remainingCapacity.toLocaleString(
                                          "fa"
                                        )}
                                      </td>
                                      <td style={{ textAlign: "center" }}>
                                        <div
                                          className="date women"
                                          style={{ textAlign: "center" }}
                                        >
                                          <label
                                            className="date"
                                            style={{ padding: "25px 20px" }}
                                          >
                                            <div
                                              className="time-range"
                                              style={{
                                                display: "flex",
                                                alignItems: "center",
                                                textAlign: "center",
                                              }}
                                            >
                                              <span>
                                                <Button
                                                  variant="success"
                                                  className=""
                                                  onClick={() => {
                                                    setTableData({
                                                      ...data,
                                                      gender: 215,
                                                      complexId: id,
                                                      fieldId: data.fieldId,
                                                    });
                                                    setTimeout(() => {
                                                      setShow(true);
                                                      dispatch(
                                                        modalData({
                                                          table: tableData,
                                                          show: show,
                                                        })
                                                      );
                                                    }, 400);
                                                  }}
                                                >
                                                  خرید بلیت
                                                </Button>
                                              </span>
                                            </div>
                                          </label>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </Table>
                          </div>
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item className="mt-2" eventKey="1">
                        <Accordion.Header>
                          {" "}
                          <Button
                            style={{
                              fontWeight: "bold",

                              fontSize: "19px",
                              border: "1px solid blue",
                              padding: "6px",
                              borderRadius: "5px",
                              backgroundColor: "blue",
                              color: "white",
                            }}
                          >
                            <span
                              style={{
                                fontWeight: "bold",

                                fontSize: "19px",
                                border: "1px solid blue",
                                padding: "6px",
                                borderRadius: "5px",
                                backgroundColor: "blue",
                                color: "white",
                              }}
                            >
                              <FontAwesomeIcon
                                icon={solid.faPerson}
                                size="lg"
                              />{" "}
                            </span>
                          </Button>
                          <span
                            style={{
                              fontWeight: "bold",
                              marginRight: "0.8rem",
                              fontSize: "19px",
                            }}
                          >
                            اقایان
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table hidden={data.gender == 215}>
                            <thead>
                              <tr>
                                <th style={{ textAlign: "center" }}>روز</th>
                                <th style={{ textAlign: "center" }}>
                                  زمان شروع و پایان
                                </th>
                                <th style={{ textAlign: "center" }}> قیمت</th>
                                <th style={{ textAlign: "center" }}>
                                  {" "}
                                  ظرفیت باقیمانده
                                </th>
                                <th style={{ textAlign: "center" }}> خرید</th>
                              </tr>
                            </thead>
                            <tbody>
                              {sessions?.map((data, index) => {
                                return (
                                  <tr>
                                    <td style={{ textAlign: "center" }}>
                                      <div
                                        className="date women"
                                        style={{ textAlign: "center" }}
                                      >
                                        <label
                                          className="date"
                                          style={{
                                            backgroundColor: "blue",
                                            color: "white",
                                            padding: "5px 20px",
                                            borderRadius: "10px",
                                          }}
                                        >
                                          {}
                                          {data.persianFinishDate
                                            .replace(/,\s*\d+$/, "")
                                            .split(",")
                                            .map((item, index) => (
                                              <p
                                                style={{ textAlign: "center" }}
                                                key={index}
                                              >
                                                {item.trim()}
                                              </p>
                                            ))}
                                        </label>
                                      </div>
                                    </td>
                                    <td style={{ textAlign: "center" }}>
                                      <div
                                        className="date women"
                                        style={{ textAlign: "center" }}
                                      >
                                        <label
                                          className="date"
                                          style={{ padding: "25px 20px" }}
                                        >
                                          <div
                                            className="time-range"
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              textAlign: "center",
                                            }}
                                          >
                                            <span>
                                              {" "}
                                              {data.persianStartTime.toLocaleString(
                                                "fa"
                                              )}
                                            </span>
                                            <span
                                              className="vertical-line"
                                              style={{ margin: "0 10px" }}
                                            >
                                              الی
                                            </span>
                                            <span>
                                              {" "}
                                              {data.persianFinishTime.toLocaleString(
                                                "fa"
                                              )}
                                            </span>
                                          </div>
                                        </label>
                                      </div>
                                    </td>
                                    <td style={{ textAlign: "center" }}>
                                      <div
                                        className="date women"
                                        style={{
                                          textAlign: "center",
                                          backgroundColor: "#f3f3f4",
                                        }}
                                      >
                                        <label
                                          className="date"
                                          style={{ padding: "25px 20px" }}
                                        >
                                          <div
                                            className="time-range"
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              textAlign: "center",
                                            }}
                                          >
                                            <span>
                                              {" "}
                                              {data.price.toLocaleString(
                                                "fa-IR"
                                              )}
                                              {""}ریال
                                            </span>
                                          </div>
                                        </label>
                                      </div>
                                    </td>
                                    <td style={{ textAlign: "center" }}>
                                      {" "}
                                      {data.remainingCapacity.toLocaleString(
                                        "fa"
                                      )}
                                    </td>
                                    <td style={{ textAlign: "center" }}>
                                      <div
                                        className="date women"
                                        style={{ textAlign: "center" }}
                                      >
                                        <label
                                          className="date"
                                          style={{ padding: "25px 20px" }}
                                        >
                                          <div
                                            className="time-range"
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              textAlign: "center",
                                            }}
                                          >
                                            <span>
                                              {" "}
                                              <Button
                                                variant="success"
                                                className=""
                                                onClick={() => {
                                                  setTableData({
                                                    ...data,
                                                    gender: 214,
                                                    complexId: id,
                                                    fieldId: data.fieldId,
                                                  });
                                                  setTimeout(() => {
                                                    setShow(true);
                                                  }, 400);
                                                }}
                                              >
                                                خرید بلیت
                                              </Button>
                                            </span>
                                          </div>
                                        </label>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
      <ModalContainer
        show={show}
        handleClose={handleClose}
        detail={allData}
        tableData={tableData}
        setShow={setShow}
      />
    </>
  );
}

export default CardDetails;
