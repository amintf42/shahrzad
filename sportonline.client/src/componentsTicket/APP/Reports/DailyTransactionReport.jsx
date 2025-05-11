import React from "react";
import Select from "react-select";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import * as solid from "@fortawesome/free-solid-svg-icons";
import persian_fa from "react-date-object/locales/persian_fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { BaseListComponent } from "../../../frameworkTicket/BaseListComponent";
import {
  Form,
  Button,
  FloatingLabel,
  InputGroup,
  Row,
  Col,
  Modal,
} from "react-bootstrap";

export default class DailyTransactionReport extends BaseListComponent {
  constructor(props) {
    super(props);
    //this.getPickerMultiSelect("Location");
  }
  columns = [
    {
      dataField: "id",
      text: "ردیف",

      style: { width: "3%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "type",
      text: "نوع خدمات",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "cashAmount",
      text: "وجه نقد(ریال)",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
    },
    {
      dataField: "creditAmount",
      text: "اعتباری",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
    },
    {
      dataField: "posAmount",
      text: "پوز",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
    },
    {
      dataField: "storeAmount",
      text: "درگاه پرداخت",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
    },
    {
      dataField: "yarane",
      text: "یارانه",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
    },
    {
      dataField: "totalSum",
      text: "مجموع درآمد(ریال)",
      show: true,

      style: { width: "10%", textAlign: "center" },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
    },
  ];

  isExcelButtonShow = true;
  apiName = "DailyTransactionReport";
  entityName = " ریالی";

  renderSearch() {
    return (
      <>
        <FloatingLabel className="my-3" controlId="date">
          <Row>
            <Col md={6}>
              <InputGroup className="mb-3">
                <InputGroup.Text className="text-dark rounded-0 bg-light">
                  از تاریخ
                </InputGroup.Text>
                <DatePicker
                  calendar={persian}
                  containerClassName="form-control"
                  inputClass="form-control"
                  placeholder="1402/01/01"
                  locale={persian_fa}
                  value={new Date(this.bindDate(this.state.search.fromDate))}
                  onChange={(value) =>
                    this.handleSearchDateChange(value, "fromDate")
                  }
                />
              </InputGroup>
            </Col>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text className="text-dark rounded-0 bg-light">
                  تا تاریخ
                </InputGroup.Text>
                <DatePicker
                  calendar={persian}
                  containerClassName="form-control"
                  inputClass="form-control"
                  placeholder="1402/01/01"
                  locale={persian_fa}
                  value={new Date(this.bindDate(this.state.search.toDate))}
                  onChange={(value) =>
                    this.handleSearchDateChange(value, "toDate")
                  }
                />
              </InputGroup>
            </Col>
          </Row>
        </FloatingLabel>

        {/* <FloatingLabel className="mt-3 " controlId="locationId" style={{ textAlign: "center" }}>
                    <InputGroup>
                        <InputGroup.Text className=" text-dark rounded-0 bg-light" >
                            مجموعه
                        </InputGroup.Text>
                        <Select
                            value={this.bindSelect(this.state.search.locationId)}
                            name="locationIds"
                            isMulti
                            inputClass="basic-multi-select "
                            placeholder="انتخاب"
                            options={this.state.optionts}
                            className="  custom-select"
                            isSearchable={true}
                            classNamePrefix="select"
                            onChange={(selectedOptions) => {
                                let ids = selectedOptions.map((item) => item.value).join(',');
                                setTimeout(() => {
                                    this.setState({
                                        search: {
                                            ...this.state.search,
                                            locationId: selectedOptions,
                                            locationIds: ids,
                                        },
                                    });
                                }, 300);
                            }}
                        />

                    </InputGroup>
                </FloatingLabel> */}
      </>
    );
  }
}
