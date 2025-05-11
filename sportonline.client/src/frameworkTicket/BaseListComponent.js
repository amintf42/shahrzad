import axios from "axios";
import BootstrapTable from "react-bootstrap-table-next";
import { BaseComponent } from "./BaseComponent";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { getUrl, getToken, getPickerUrl } from "./utility";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Row,
  Col,
  ButtonGroup,
  Button,
  Card,
  Accordion,
} from "react-bootstrap";
import "./ResponsiveTable.css";
import { generateExcelReport } from "./excelUtils";

export class BaseListComponent extends BaseComponent {
  constructor(props) {
    super(props);
    this.state = {
      list: [],
      search: {},
      alert: {},
      pickers: {},
      optionts: [],
      showExcelButton: false,
    };
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleSearchDateChange = this.handleSearchDateChange.bind(this);
    this.handleSearchSelectChange = this.handleSearchSelectChange.bind(this);
    this.downloadExcel = this.downloadExcel.bind(this);
  }

  componentDidMount() {
    // this.resetForm();
    // this.showList();
  }

  getSearch() {
    var result = "";
    Object.keys(this.state.search).map((key) => {
      if (this.state.search[key] !== undefined && this.state.search[key] !== "")
        result += key + "=" + this.state.search[key] + "&";
    });
    return result;
  }

  clearSearch() {
    this.setState({ search: {}, showExcelButton: false }, this.showList);
  }

  showList() {
    var predicate = this.getSearch();
    var filter = this.props.location?.search;
    if (filter === undefined || filter === null || filter.length <= 0)
      filter = "?" + predicate;
    else filter += "&" + predicate;
    axios
      .get(getUrl(this.apiName, "List") + filter, {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        if (response.data.statusCode == 401) this.props.history.push("/login");
        if (response.data.type === 2) {
          this.showExecutionResult(response.data.result);
        } else
          this.setState({ list: response.data.result, showExcelButton: true });
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  handleSearchChange(event) {
    const { name, value } = event.target;
    this.setState({ search: { ...this.state.search, [name]: value } });
  }

  handleSearchDateChange(value, name) {
    this.setState({
      search: {
        ...this.state.search,
        [name]: value === "" ? "" : value.toDate().toISOString(),
      },
    });
  }

  handleSearchSelectChange(event) {
    const { name, value, type } = event.target;
    this.setState({
      search: { ...this.state.search, [name]: parseInt(value) },
    });
  }

  getPickerMultiSelect = async (
    pickerName,
    condition = null,
    parentField = null
  ) => {
    await axios
      .get(
        getPickerUrl(
          "List",
          "?Picker=" +
            `${pickerName}&condition=${condition}&parentField=${parentField}`
        ),
        {
          headers: { Authorization: getToken() },
        }
      )
      .then((response) => {
        if (response.data.type === 0) {
          const data = response.data.result.map((item) => {
            return {
              value: parseInt(item.id),
              label: item.title,
            };
          });
          this.setState({ optionts: data });
        }
      });
  };

  downloadExcel() {
    const csvHeaders = this.columns.map((column) => ({
      label: column.text,
      key: column.dataField,
    }));
    generateExcelReport(this.state.list, csvHeaders, this.apiName);
  }

  render() {
    const rowStyle = (row, rowIndex) => {
      return {
        backgroundColor: rowIndex % 2 === 0 ? "#f5f7f9" : "#ffffff",
      };
    };

    return (
      <>
        {this.renderAlarm()}
        <Row className="mt-3">
          <Card style={{ width: "90%", margin: "0 auto" }}>
            <Card.Body>
              <Card.Title
                className="text-end"
                style={{ color: "black", fontSize: "16px" }}
              >
                گزارش {this.entityName}
              </Card.Title>
              <Accordion
                style={{ width: "95%" }}
                className="mb-3 mt-3"
                bg="light"
                defaultActiveKey="0"
              >
                <Accordion.Item eventKey="0" flush>
                  <Accordion.Header>جستجوی {this.entityName}</Accordion.Header>
                  <Accordion.Body>
                    {this.renderSearch()}
                    <ButtonGroup
                      aria-label="Search Buttons"
                      className="text-center mb-3"
                    >
                      <Button
                        style={{ marginLeft: "10px" }}
                        variant="outline-primary"
                        type="button"
                        onClick={() => this.showList()}
                        className="me-2"
                      >
                        <FontAwesomeIcon icon={solid.faSearch} /> جستجو
                      </Button>
                      <Button
                        variant="outline-secondary"
                        type="button"
                        onClick={() => this.clearSearch()}
                      >
                        <FontAwesomeIcon icon={solid.faEye} /> نمایش همه
                      </Button>
                    </ButtonGroup>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              <div className="table-responsive">
                <BootstrapTable
                  classes="grid"
                  className="mt-3"
                  keyField="id"
                  data={this.state.list}
                  columns={this.columns}
                  rowStyle={rowStyle}
                  style={{
                    width: "100%",
                    maxWidth: "90%",
                    marginLeft: "auto",
                    marginRight: "auto",
                  }}
                />
              </div>

              {this.state.showExcelButton && this.isExcelButtonShow && (
                <Button
                  className="btn btn-primary mb-3"
                  onClick={this.downloadExcel}
                >
                  دریافت گزارش اکسل
                </Button>
              )}
            </Card.Body>
          </Card>
        </Row>
      </>
    );
  }
}
