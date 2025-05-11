import axios from "axios";
import React, { Component } from "react";
import AthleteService from "./AthleteService";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import {
  getToken,
  getUrl,
  getPickerUrl,
} from "../../../frameworkTicket/utility";
import { BaseManageComponent } from "../../../frameworkTicket/BaseManageComponent";
import {
  Button,
  Card,
  Col,
  Container,
  FloatingLabel,
  Form,
  InputGroup,
  Row,
  Tabs,
  Tab,
} from "react-bootstrap";

export default class AthletRegistration extends BaseManageComponent {
  constructor(props) {
    super(props);
    this.state = {
      ...this.state,
      isNational: true,
    };
    this.initEnumerable("Gender", true);
  }

  apiName = "Person";
  entityName = "مشخصات ورزشکار";

  columns = [
    {
      dataField: "",
      text: "ردیف",

      headerStyle: { textAlign: "center", width: "3%" },
      style: { width: "3%", textAlign: "center" },

      formatter: (cell, row, rowIndex) => {
        return <strong>{rowIndex + 1}</strong>;
      },
    },
    {
      dataField: "firstName",
      text: "نام",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "lastName",
      text: "نام خانوادگی",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "nationalCode",
      text: "کد ملی",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "cellPhone",
      text: "شماره موبایل",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
  ];

  handleTabChange = (k) => {
    if (k == 1) {
      this.setState({ existsTab: false });
    } else {
      this.setState({ existsTab: true });
    }
  };

  getCivilVerification = async () => {
    await axios
      .get(
        getUrl(
          "Person",
          `CivilVerification?nationalCode=${this.state.item.nationalCode}&birthDate=${this.state.item.birthDay}`
        ),
        {
          headers: { Authorization: getToken() },
        }
      )
      .then((response) => {
        if (response.data.type === 0) {
          this.setState({
            item: {
              ...this.state.item,
              firstName: response.data.result.result.name,
              lastName: response.data.result.result.family,
              genderId: response.data.result.result.gender,
              father: response.data.result.result.fatherName,
            },
          });
        }
      });
  };

  renderForm() {
    return (
      <Container fluid>
        <Tabs
          onSelect={this.handleTabChange}
          defaultActiveKey="1"
          id="uncontrolled-tab-example"
          className="mb-3"
        >
          <Tab eventKey={1} title="ورزشکاران">
            <Row>
              <div className="card planned_task">
                <div className="body">
                  <Form.Group className="mb-3" controlId="isNational">
                    <Form.Check
                      inline
                      type="checkbox"
                      label="اتباع خارجی"
                      value={this.state.item.isNational}
                      onChange={(e) =>
                        this.setState({
                          item: {
                            ...this.state.item,
                            isNational: e.target.checked,
                          },
                        })
                      }
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="birthDay">
                    <Form.Label>تاریخ تولد</Form.Label>
                    <InputGroup>
                      <DatePicker
                        required
                        name="birthDay"
                        calendar={persian}
                        locale={persian_fa}
                        containerClassName="form-control"
                        inputClass="form-control text-dark"
                        placeholder="1403/01/01"
                        value={
                          this.state.item.birthDay === null
                            ? null
                            : new Date(this.bindDate(this.state.item.birthDay))
                        }
                        onChange={(value) =>
                          this.setState({
                            item: {
                              ...this.state.item,
                              birthDay: value.toDate().toISOString(),
                            },
                          })
                        }
                      />
                    </InputGroup>
                    <Form.Control.Feedback type="invalid">
                      انتخاب تاریخ تولد الزامی است!
                    </Form.Control.Feedback>
                  </Form.Group>
                  {this.state.item.isNational === false && (
                    <Form.Group className="mb-3" controlId="nationalCode">
                      <Form.Label>کد ملی</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        name="nationalCode"
                        value={this.state.item.nationalCode}
                        onChange={this.handleInputChange}
                      />
                      <Form.Control.Feedback type="invalid">
                        انتخاب کدملی الزامی است!
                      </Form.Control.Feedback>
                    </Form.Group>
                  )}
                  {(this.state.item.isNational === false ||
                    this.state.item.isNational === null) && (
                    <Form.Group
                      className="mb-3"
                      controlId="civilVerificationButton"
                    >
                      <Button
                        style={{ margin: "5px 10px" }}
                        onClick={() => {
                          this.getCivilVerification();
                        }}
                        variant="outline-primary"
                      >
                        جستجو در ثبت احوال
                      </Button>
                    </Form.Group>
                  )}
                  <Form.Group className="mb-3" controlId="firstName">
                    <Form.Label> نام</Form.Label>
                    <Form.Control
                      required
                      name="firstName"
                      value={this.state.item.firstName}
                      disabled={this.state.item.isNational === false}
                      onChange={this.handleInputChange}
                    />
                    <Form.Control.Feedback type="invalid">
                      انتخاب نام الزامی است!
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="lastName">
                    <Form.Label>نام خانوادگی </Form.Label>
                    <Form.Control
                      required
                      name="lastName"
                      value={this.state.item.lastName}
                      onChange={this.handleInputChange}
                      disabled={this.state.item.isNational === false}
                    />
                    <Form.Control.Feedback type="invalid">
                      انتخاب نام خانوادگی الزامی است!
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="fatherName">
                    <Form.Label> نام پدر</Form.Label>
                    <Form.Control
                      required
                      name="fatherName"
                      value={this.state.item.father}
                      disabled={this.state.item.isNational === false}
                    />
                    <Form.Control.Feedback type="invalid">
                      انتخاب نام پدر الزامی است!
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="genderId">
                    <Form.Label> جنسیت</Form.Label>
                    <InputGroup>
                      <Form.Select
                        required
                        name="genderId"
                        className="custom-select"
                        disabled={this.state.item.isNational === false}
                        value={this.state.item.genderId}
                        onChange={(e) => {
                          this.setState({
                            item: {
                              ...this.state.item,
                              genderId: parseInt(e.target.value),
                            },
                          });
                        }}
                      >
                        {this.getPickerOptions("Gender")}
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        انتخاب جنسیت الزامی است!
                      </Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="cellPhone">
                    <Form.Label>شماره موبایل </Form.Label>
                    <Form.Control
                      name="cellPhone"
                      required
                      value={this.state.item.cellPhone}
                      onChange={(e) => {
                        if (this.state.item.isNational === false) {
                          this.setState({
                            item: {
                              ...this.state.item,
                              cellPhone: e.target.value,
                            },
                          });
                        } else {
                          this.setState({
                            item: {
                              ...this.state.item,
                              cellPhone: e.target.value,
                              nationalCode: e.target.value,
                            },
                          });
                        }
                      }}
                    />
                    <Form.Control.Feedback type="invalid">
                      انتخاب شماره موبایل الزامی است!
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="insurance">
                    <Form.Check
                      inline
                      type="checkbox"
                      label="بیمه"
                      checked={this.state.item.insurance}
                      onChange={(e) =>
                        this.setState({
                          item: {
                            ...this.state.item,
                            insurance: e.target.checked,
                          },
                        })
                      }
                    />
                  </Form.Group>
                  {this.state.item.insurance === true && (
                    <Form.Group className="mb-3" controlId="insuranceCode">
                      <Form.Label>کد بیمه </Form.Label>
                      <Form.Control
                        name="insuranceCode"
                        value={this.state.item.insuranceCode}
                        onChange={this.handleInputChange}
                      />
                    </Form.Group>
                  )}
                  <Form.Group className="mb-3" controlId="mailAddress">
                    <Form.Label>ایمیل </Form.Label>
                    <Form.Control
                      name="mailAddress"
                      value={this.state.item.mailAddress}
                      onChange={this.handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="phone">
                    <Form.Label>شماره تلفن </Form.Label>
                    <Form.Control
                      name="phone"
                      value={this.state.item.phone}
                      onChange={this.handleInputChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="address">
                    <Form.Label>آدرس </Form.Label>
                    <Form.Control
                      as="textarea"
                      type="text"
                      name="address"
                      value={this.state.item.address}
                      onChange={this.handleInputChange}
                    />
                  </Form.Group>
                </div>
              </div>
            </Row>
          </Tab>

          <Tab eventKey={2} title=" کلاس ورزشکار">
            {this.state.item.id ? (
              <AthleteService parentId={this.state.item.id} />
            ) : (
              <strong>لطفا یک رکورد انتخاب کنید</strong>
            )}
          </Tab>
        </Tabs>
      </Container>
    );
  }

  renderSearch() {
    return (
      <>
        <FloatingLabel
          className="mb-3"
          controlId="Search_NationalCode"
          label="کدملی"
        >
          <Form.Control
            type="text"
            name="Search_NationalCode"
            placeholder="کدملی"
            value={this.bindText(this.state.search.Search_NationalCode)}
            onChange={this.handleSearchChange}
          />
        </FloatingLabel>
      </>
    );
  }
}
