import React from "react";
import { BaseComponent } from "./BaseComponent";
import axios from "axios";
// import "../asset/style/pages.css";
// import "../asset/style/Pagination.css";
import Pagination from "react-bootstrap/Pagination";

import cellEditFactory from "react-bootstrap-table2-editor";
import {
  Row,
  Col,
  Form,
  ButtonGroup,
  Button,
  Card,
  Accordion,
} from "react-bootstrap";
import BootstrapTable from "react-bootstrap-table-next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { getUrl, getToken } from "./utility";
import { Dropdown } from "react-bootstrap";
// import "../asset/style/pages.css";

export class BaseManageComponent extends BaseComponent {
  constructor(props) {
    super(props);
    this.formRef = React.createRef();
    this.state = {
      currentPage: 1,
      pageSize: 15,
      active: false,
      totalData: "",
      list: [],
      item: {},
      search: {},
      alert: {},
      validated: false,
      pickers: {},
      page: {},
      loading: false,
      response: [],
      pageNumbers: [1, 2, 3, 4, 5],
      existsTab: false,
      pageSize: "20",
    };
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleSearchDateChange = this.handleSearchDateChange.bind(this);
    this.isCustomButton = false;
  }

  componentDidMount() {
    this.resetForm();
    // this.getResults(this.state.currentPage, this.state.pageSize);
  }
  getResults = async (pageNo, pageSize) => {
    var filter = this.props.location.search;
    if (parseInt(pageNo) == this.state.pageNumbers.at(-1)) {
      this.state.pageNumbers.push(this.state.pageNumbers.at(-1) + 1);
    }
    const smallestValue = Math.min(...this.state.pageNumbers);
    if (this.state.pageNumbers.length > 5) {
      this.state.pageNumbers.shift();
    }
    if (smallestValue === parseInt(pageNo)) {
      const data = this.state.pageNumbers
        .map((items) => {
          return items - 1;
        })
        .filter((items) => {
          return items > 0;
        });
      this.setState({ pageNumbers: data });
    }
    await axios
      .get(
        getUrl(this.apiName, "List") +
          filter +
          `?pageNumber=${pageNo || this.state.pageNumbers}&pageSize=${
            pageSize === undefined ? this.state.pageSize : pageSize
          }`,
        {
          headers: { Authorization: getToken() },
        }
      )
      .then((response) => {
        this.setState({ list: response.data.result.data, currentPage: pageNo });
      });
  };
  //fetch a data
  //or update a query to get data

  getSearch() {
    var result = "";
    Object.keys(this.state.search).map((key) => {
      if (this.state.search[key] !== undefined && this.state.search[key] !== "")
        result += key + "=" + this.state.search[key] + "&";
    });
    return result;
  }

  clearSearch() {
    this.setState({ search: {} }, this.showList);
  }
  showList(pageNo, pageSize) {
    var predicate = this.getSearch();
    var filter = this.props.location?.search;
    if (filter == undefined || filter === null || filter.length <= 0)
      filter = "?" + predicate;
    else filter += "&" + predicate;
    if (parseInt(pageNo) == this.state.pageNumbers.at(-1)) {
      this.state.pageNumbers.push(this.state.pageNumbers.at(-1) + 1);
    }
    const smallestValue = Math.min(...this.state.pageNumbers);
    if (this.state.pageNumbers.length > 5) {
      this.state.pageNumbers.shift();
    }
    if (smallestValue === parseInt(pageNo) && parseInt(pageNo) !== 1) {
      const data = this.state.pageNumbers
        .map((items) => {
          return items - 1;
        })
        .filter((items) => {
          return items > 0;
        });
      this.setState({ pageNumbers: data });
    }

    axios
      .get(
        getUrl(this.apiName, "List") +
          filter +
          `_pageNumber=${pageNo ? pageNo : this.state.currentPage}&pageSize=${
            pageSize ? pageSize : 5
          }`,

        { headers: { Authorization: getToken() } }
      )
      .then((response) => {
        this.setState({
          list: response.data.result.data,
          currentPage: pageNo === undefined ? 1 : pageNo,
        });
        this.setState({ totalData: response.data.result.totalRecords });
        if (response.data.statusCode == 401) this.props.history.push("/login");
        if (response.data.type === 2)
          this.showExecutionResult(response.data.result.data);
        else {
          this.setState({ list: response.data.result.data });
        }
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  showDetail(id) {
    axios
      .get(getUrl(this.apiName, "Detail", id), {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        if (response.data.statusCode == 401) this.props.history.push("/login");
        if (response.data.type === 2) this.showExecutionResult(response.data);
        else {
          this.setState({ item: response.data.result });
          this.setState({ validated: false });
        }
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  insertItem() {
    if (!this.formIsValid()) return;
    axios
      .post(getUrl(this.apiName, "Insert"), this.state.item, {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        this.showExecutionResult(response.data);
        if (response.data.type !== 2) {
          this.resetForm();
          this.setState({
            item: {},
          });
        }
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  updateItem() {
    if (!this.formIsValid()) return;
    axios
      .put(getUrl(this.apiName, "Update"), this.state.item, {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        this.showExecutionResult(response.data);
        if (response.data.type !== 2) {
          this.resetForm();
          this.setState({
            item: {},
          });
        }
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  formIsValid() {
    var form = this.formRef.current;
    if (form.checkValidity() === false) {
      this.setState({ validated: true });
      return false;
    }
    return true;
  }

  deleteItem(id) {
    if (!window.confirm("آیا از حذف اطلاعات اطمینان دارید؟")) return;
    axios
      .delete(getUrl(this.apiName, "Delete", id ? id : this.state.item.id), {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        this.showExecutionResult(response.data);
        if (response.data.type !== 2) {
          this.resetForm();
          this.setState({
            item: {},
          });
        }
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  resetForm() {
    this.showList(this.state.currentPage, this.state.pageSize);
    this.showDetail(0);
    // this.getResults(this.state.currentPage, this.state.pageSize);
  }
  handelPagination(event) {
    this.setState({ page: event.target.innerText });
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

  selectRow = {
    mode: "radio",
    clickToSelect: true,
    hideSelectColumn: true,
    classes: "selected-row",
    onSelect: (row, isSelect, rowIndex, e) => {
      this.showDetail(row.id);
    },
  };

  render() {
    const rowEvents = {
      onMouseEnter: (e, row, rowIndex) => {
        e.target.style.cursor = "pointer";
      },
      onMouseLeave: (e, row, rowIndex) => {
        e.target.style.cursor = "default";
      },
    };
    const isUpdateButtonDisabled = this.disabled;
    const isDeleteButtonDisabled = this.disabled;
    return (
      <div div className="container-fluid">
        {this.renderAlarm()}
        <div className="block-header">
          <div className="row clearfix">
            <div className="card planned_task mb-1">
              <div className="col-md-12 col-sm-12">
                <div className="body">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}>
                    <h1>{this.entityName}</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Row className="">
          <Col md={12} lg={6} className="manage-list">
            <div className="card planned_task">
              <div className="header">
                {" "}
                <h2>لیست {this.entityName}</h2>
              </div>
              <div className="body">
                <Accordion className="mb-3" bg="light">
                  <Accordion.Item eventKey="0" flush>
                    <Accordion.Header>
                      جستجوی {this.entityName}
                    </Accordion.Header>
                    <Accordion.Body>
                      {this.renderSearch()}
                      <ButtonGroup
                        aria-label="Search Buttons"
                        className="text-center mb-3">
                        <Button
                          variant="outline-primary"
                          type="button"
                          onClick={() => this.showList()}>
                          <FontAwesomeIcon icon={solid.faSearch} /> جستجو
                        </Button>
                        <Button
                          variant="outline-secondary"
                          type="button"
                          onClick={() => this.clearSearch()}>
                          <FontAwesomeIcon icon={solid.faEye} /> نمایش همه
                        </Button>
                      </ButtonGroup>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
                <BootstrapTable
                  striped
                  bordered
                  hover
                  classes="table table-custom table-hover   "
                  keyField="id"
                  data={this.state.list}
                  columns={this.columns}
                  selectRow={this.selectRow}
                  // pagination={paginationFactory()}
                  // pagination={paginationFactory(options)}

                  // filter={filterFactory()}
                  // filterPosition="top"
                  rowEvents={rowEvents}
                />
                <nav aria-label="Page navigation example">
                  <ul className="pagination ">
                    <li
                      className="page-item text-dark"
                      onClick={(e) => {
                        this.showList(
                          this.state.currentPage - 1,
                          this.state.pageSize
                        );
                      }}>
                      <a
                        style={{ cursor: "pointer" }}
                        className="page-link"
                        aria-label="Previous">
                        <span aria-hidden="true">«</span>
                        <span className="sr-only">Previous</span>
                      </a>
                    </li>
                    {this.state.pageNumbers.map((item, index) => {
                      return (
                        <li
                          //  className={
                          //                 location.pathname == element.physicalPath && 'current'
                          //               }
                          className={`page-item ${
                            this.state.currentPage == item ? `active` : ``
                          }`}
                          //   active={this.state.lotscurrentPage == item}
                          onClick={(e) => {
                            this.showList(
                              e.target.innerHTML,
                              this.state.pageSize
                            );
                          }}>
                          <a
                            className="page-link"
                            style={{ cursor: "pointer" }}>
                            {item}
                          </a>
                        </li>
                      );
                    })}

                    <li
                      className="page-item"
                      onClick={(e) => {
                        this.showList(
                          this.state.currentPage + 1,
                          this.state.pageSize
                        );
                      }}>
                      <a
                        style={{ cursor: "pointer" }}
                        className="page-link"
                        aria-label="Next">
                        <span aria-hidden="true">»</span>
                        <span className="sr-only">Next</span>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </Col>
          <Col md={12} lg={6} className="manage-detail">
            <div className="card planned_task">
              <div className="header">
                <h2>جزئیات {this.entityName}</h2>
              </div>

              <div className="body">
                <Form
                  ref={this.formRef}
                  noValidate
                  validated={this.state.validated}>
                  {this.renderForm()}
                  <Row>
                    {this.state.existsTab ? (
                      <></>
                    ) : (
                      <>
                        <ButtonGroup
                          aria-label="Manage Buttons"
                          className="float-left">
                          {this.state.item.id > 0 ? (
                            <>
                              {this.isCustomButton
                                ? this.renderCustomButtons()
                                : null}
                              <Button
                                disabled={isUpdateButtonDisabled}
                                variant="outline-primary"
                                type="button"
                                onClick={() => {
                                  this.updateItem();
                                }}>
                                <FontAwesomeIcon icon={solid.faEdit} /> ثبت
                              </Button>
                              <Button
                                disabled={isDeleteButtonDisabled}
                                variant="outline-danger"
                                type="button"
                                onClick={() => this.deleteItem()}>
                                <FontAwesomeIcon icon={solid.faTrash} /> حذف
                              </Button>
                            </>
                          ) : (
                            <Button
                              variant="outline-primary"
                              type="button"
                              onClick={() => {
                                this.insertItem();
                              }}>
                              <FontAwesomeIcon icon={solid.faPlus} /> ایجاد
                            </Button>
                          )}
                          <Button
                            variant="outline-secondary"
                            type="button"
                            onClick={() => {
                              window.location.reload();
                            }}>
                            <FontAwesomeIcon icon={solid.faUndo} /> انصراف
                          </Button>
                        </ButtonGroup>
                      </>
                    )}
                  </Row>
                </Form>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    );
  }
}
