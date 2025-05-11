import axios from "axios";
import DetailsModal from "./DetailsModal";
import DatePicker from "react-multi-date-picker";
import { showMessage } from "../../service/utilitys";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { BaseListComponent } from "../../../../frameworkTicket/BaseListComponent";
import {
  Form,
  Button,
  FloatingLabel,
  InputGroup,
  Row,
  Col,
  Modal,
} from "react-bootstrap";

export default class PlaceRentalReport extends BaseListComponent {
  constructor(props) {
    super(props);
    this.state = {
      ...this.state,
      modalShow: false,

      selectedRow: null,
      detailsData: [],
    };
    this.initPicker(
      "Place",
      true,
      `locationId=${JSON.parse(localStorage.getItem("userInfo"))?.locationId}`
    );
  }
  columns = [
    {
      dataField: "",
      text: "ردیف",

      style: { width: "3%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{rowIndex + 1}</strong>;
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "contractNumber",
      text: " شماره قرارداد",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
      events: {
        onClick: async (e, column, columnIndex, row, rowIndex) => {
          await this.fetchDetails(row.id);
          this.setState({ modalShow: true, selectedRow: row });
        },
        onMouseEnter: (e, column, columnIndex, row, rowIndex) => {
          if (row.persons !== 0)
            e.currentTarget.style.backgroundColor = "#D3D3D3";
        },
        onMouseLeave: (e, column, columnIndex, row, rowIndex) => {
          if (row.persons !== 0) e.currentTarget.style.backgroundColor = "";
        },
      },
    },
    {
      dataField: "transactionId",
      text: " شماره تراکنش",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "placeTitle",
      text: "سالن",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "rentPrice",
      text: " شهریه(ریال)",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "firstName",
      text: "نام",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "lastName",
      text: "نام خانوادگی",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "post",
      text: "سمت بهره بردار",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "cellPhone",
      text: "شماره تماس بهره بردار",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "fieldTitle",
      text: "رشته",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "sessionCount",
      text: "تعداد جلسات",
      show: true,

      style: { width: "3%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
    },
    {
      dataField: "fromDate",
      text: "از تاریخ",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "toDate",
      text: "تا تاریخ ",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "contractDate",
      text: "تاریخ قرارداد",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      footer: (columnData) => (columnData = " "),
    },
    {
      dataField: "payAmount",
      text: "مبلغ کل پرداختی",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
    },
    {
      dataField: "paymentTypeTitle",
      text: "روش پرداختی ",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) => (columnData = " "),
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
    },
    {
      dataField: "discountAmount",
      text: "مبلغ تخفیف",
      show: true,

      style: { width: "10%", textAlign: "center" },
      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
      footer: (columnData) =>
        columnData
          .reduce((acc, item) => acc + item, 0)
          ?.toLocaleString("fa-IR"),
      footerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
    },
  ];
  isExcelButtonShow = true;
  apiName = "PlaceRentalIncomeClientReport";
  entityName = " اجاره سالن";

  fetchDetails = async (id) => {
    try {
      const response = await axios.get(
        `/PlaceRentalIncomeClientReport/Details/${id}`
      );
      if (response.data.type !== 0) {
        showMessage(response.data.type, response.data.message);
      }
      this.setState({ detailsData: response.data.result });
    } catch (error) {
      console.error("Error fetching person list:", error);
      this.setState({ detailsData: [] });
    }
  };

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

        <FloatingLabel className="my-3" controlId="date">
          <Row>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text className="text-dark rounded-0 bg-light">
                  مکان
                </InputGroup.Text>
                <Form.Select
                  name="placeId"
                  className="custom-select"
                  value={this.bindSelect(this.state.search.placeId)}
                  onChange={this.handleSearchSelectChange}
                >
                  {this.getPickerOptions("Place")}
                </Form.Select>
              </InputGroup>
            </Col>
          </Row>
        </FloatingLabel>
      </>
    );
  }

  renderModal() {
    const { modalShow, selectedRow, detailsData } = this.state;

    return (
      <Modal
        show={modalShow}
        onHide={() =>
          this.setState({
            modalShow: false,
            selectedRow: null,
            detailsData: null,
          })
        }
        size="xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>جزییات اجاره سالن</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRow && <DetailsModal data={detailsData} />}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() =>
              this.setState({
                modalShow: false,
                selectedRow: null,
                detailsData: null,
              })
            }
          >
            بستن
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }

  render() {
    return (
      <>
        {super.render()}
        {this.renderModal()}
      </>
    );
  }
}
