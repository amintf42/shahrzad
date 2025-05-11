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
  ButtonGroup,
  Button,
  FloatingLabel,
  InputGroup,
  Row,
  Table,
  Card,
  Accordion,
  Alert,
  Col,
} from "react-bootstrap";

export default class DailySaleReport extends BaseListComponent {
  constructor(props) {
    super(props);
  }

  apiName = "DailySaleReport";

  calculateTotals = () => {
    const totals = {
      pos: 0,
      cash: 0,
      store: 0,
      credit: 0,
      posAmount: 0,
      cashAmount: 0,
      storeAmount: 0,
      creditAmount: 0,
      totalSumInSession: 0,
      totalCountInSession: 0,
    };

    this.state.list.forEach((item) => {
      totals.cash += item.cash || 0;
      totals.credit += item.credit || 0;
      totals.pos += item.pos || 0;
      totals.store += item.store || 0;
      totals.totalCountInSession += item.totalCountInSession || 0;
      totals.cashAmount += item.cashAmount || 0;
      totals.creditAmount += item.creditAmount || 0;
      totals.posAmount += item.posAmount || 0;
      totals.storeAmount += item.storeAmount || 0;
      totals.totalSumInSession += item.totalSumInSession || 0;
    });

    return totals;
  };

  componentDidUpdate(prevProps, prevState) {
    if (prevState.list !== this.state.list) {
      this.calculateTotals();
    }
  }

  showList(callback) {
    super.showList(() => {
      this.calculateTotals();
      if (callback) {
        callback();
      }
    });
  }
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
      </>
    );
  }
  render() {
    const totals = this.calculateTotals();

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
                گزارش فروش گیشه {this.entityName}
              </Card.Title>
              <Accordion
                style={{ width: "95%" }}
                className="mb-3 mt-3"
                bg="light"
                defaultActiveKey="0"
              >
                <Accordion.Item eventKey="0" flush>
                  <Accordion.Header>جستجوی فروش گیشه</Accordion.Header>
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
                <Table
                  bordered
                  className="text-center"
                  style={{ width: "100%" }}
                >
                  <thead
                    style={{
                      textAlign: "center",
                      width: "8%",
                      backgroundColor: "#c7e6ff",
                    }}
                  >
                    <tr>
                      <th rowSpan="2">ردیف</th>
                      <th colSpan="3">سانس </th>
                      <th rowSpan="2">عنوان</th>
                      <th rowSpan="2">نقد </th>
                      <th rowSpan="2">اعتباری</th>
                      <th rowSpan="2">پوز</th>
                      <th rowSpan="2">درگاه پرداخت</th>
                      <th rowSpan="2">جمع پذیرش سانس </th>
                    </tr>
                    <tr>
                      <th>عنوان</th>
                      <th>نوع </th>
                      <th>ساعت </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(this.state.list) &&
                      this.state.list.map((item, index) => (
                        <>
                          <tr
                            key={index}
                            style={{
                              backgroundColor:
                                index % 2 === 0 ? "#FFFFFF" : "#f5f7f9",
                            }}
                          >
                            <td
                              rowspan="2"
                              scope="rowgroup"
                              style={{ backgroundColor: "#f9f9f9" }}
                            >
                              {item.id}
                            </td>
                            <td
                              rowspan="2"
                              scope="rowgroup"
                              style={{ backgroundColor: "#f9f9f9" }}
                            >
                              {item.title}
                            </td>
                            <td
                              rowspan="2"
                              scope="rowgroup"
                              style={{ backgroundColor: "#f9f9f9" }}
                            >
                              {item.type}
                            </td>
                            <td
                              rowspan="2"
                              scope="rowgroup"
                              style={{ backgroundColor: "#f9f9f9" }}
                            >
                              {item.time}
                            </td>

                            <td>تعداد نفرات</td>
                            <td>{item.cash?.toLocaleString("fa")}</td>
                            <td>{item.credit?.toLocaleString("fa")}</td>
                            <td>{item.pos?.toLocaleString("fa")}</td>
                            <td>{item.store?.toLocaleString("fa")}</td>
                            <td>
                              {item.totalCountInSession?.toLocaleString("fa")}
                            </td>
                          </tr>
                          <tr>
                            <td>وجه دریافتی</td>
                            <td>
                              {item.cashAmount
                                ? item.cashAmount.toLocaleString("fa-IR")
                                : null}
                            </td>
                            <td>
                              {item.creditAmount
                                ? item.creditAmount.toLocaleString("fa-IR")
                                : null}
                            </td>
                            <td>
                              {item.posAmount
                                ? item.posAmount.toLocaleString("fa-IR")
                                : null}
                            </td>
                            <td>
                              {item.storeAmount
                                ? item.storeAmount.toLocaleString("fa-IR")
                                : null}
                            </td>
                            <td>
                              {item.totalSumInSession
                                ? item.totalSumInSession.toLocaleString("fa-IR")
                                : null}
                            </td>
                          </tr>
                        </>
                      ))}
                  </tbody>
                  <tfoot
                    style={{
                      textAlign: "center",
                      width: "8%",
                      backgroundColor: "#c7e6ff",
                    }}
                  >
                    <tr>
                      <td
                        colSpan="5"
                        style={{ backgroundColor: "#c7e6ff" }}
                      ></td>
                      <td>{totals.cashAmount?.toLocaleString("fa-IR")}</td>
                      <td>{totals.creditAmount?.toLocaleString("fa-IR")}</td>
                      <td>{totals.posAmount?.toLocaleString("fa-IR")}</td>
                      <td>{totals.storeAmount?.toLocaleString("fa-IR")}</td>
                      <td>
                        {totals.totalSumInSession?.toLocaleString("fa-IR")}
                      </td>
                    </tr>
                  </tfoot>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Row>
      </>
    );
    // return (
    //   <>
    //     {this.renderAlarm()}
    //     <Row className="mt-3">
    //       <Col md={12} lg={12} className="manage-list">
    //         <Card style={{ width: "90%", margin: "0 auto" }}>
    //           <Card.Body>
    //             <Card.Title>گزارش فروش گیشه</Card.Title>
    //             <Accordion style={{ width: "95%" }} className="mb-3 mt-3" bg="light" defaultActiveKey="0" >
    //               <Accordion.Item eventKey="0" flush>
    //                 <Accordion.Header>جستجوی فروش گیشه</Accordion.Header>
    //                 <Accordion.Body>
    //                   {this.renderSearch()}
    //                   <ButtonGroup aria-label="Search Buttons" className="text-center mb-3">
    //                     <Button variant="outline-primary" type="button" onClick={() => this.showList()}>
    //                       <FontAwesomeIcon icon={solid.faSearch} /> جستجو
    //                     </Button>
    //                     <Button variant="outline-secondary" type="button" onClick={() => this.clearSearch()}>
    //                       <FontAwesomeIcon icon={solid.faEye} /> نمایش همه
    //                     </Button>
    //                   </ButtonGroup>
    //                 </Accordion.Body>
    //               </Accordion.Item>
    //             </Accordion>
    //             <div style={{ overflowX: "auto" }}>
    //               <Table bordered className="text-center" style={{ width: "100%" }}>
    //                 <thead style={{ textAlign: "center", width: "8%", backgroundColor: "#c7e6ff" }}>
    //                   <tr>
    //                     <th rowSpan="2">ردیف</th>
    //                     <th colSpan="3">سانس </th>
    //                     <th rowSpan="2">عنوان</th>
    //                     <th rowSpan="2">نقد </th>
    //                     <th rowSpan="2">اعتباری</th>
    //                     <th rowSpan="2">پوز</th>
    //                     <th rowSpan="2">درگاه پرداخت</th>
    //                     <th rowSpan="2">جمع پذیرش سانس </th>
    //                   </tr>
    //                   <tr>
    //                     <th>عنوان</th>
    //                     <th>نوع </th>
    //                     <th>ساعت </th>
    //                   </tr>
    //                 </thead>
    //                 <tbody>
    //                   {Array.isArray(this.state.list) && this.state.list.map((item, index) => (
    //                     <>
    //                       <tr key={index} style={{ backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#f5f7f9" }}>
    //                         <td rowspan="2" scope="rowgroup" style={{ backgroundColor: "#f9f9f9" }}>
    //                           {item.id}
    //                         </td>
    //                         <td rowspan="2" scope="rowgroup" style={{ backgroundColor: "#f9f9f9" }}>
    //                           {item.title}
    //                         </td>
    //                         <td rowspan="2" scope="rowgroup" style={{ backgroundColor: "#f9f9f9" }}>
    //                           {item.type}
    //                         </td>
    //                         <td rowspan="2" scope="rowgroup" style={{ backgroundColor: "#f9f9f9" }}>
    //                           {item.time}
    //                         </td>

    //                         <td>تعداد نفرات</td>
    //                         <td>{item.cash?.toLocaleString("fa")}</td>
    //                         <td>{item.credit?.toLocaleString("fa")}</td>
    //                         <td>{item.pos?.toLocaleString("fa")}</td>
    //                         <td>{item.store?.toLocaleString("fa")}</td>
    //                         <td>{item.totalCountInSession?.toLocaleString("fa")}</td>
    //                       </tr>
    //                       <tr>
    //                         <td>وجه دریافتی</td>
    //                         <td>{item.cashAmount ? item.cashAmount.toLocaleString("fa-IR") : null}</td>
    //                         <td>{item.creditAmount ? item.creditAmount.toLocaleString("fa-IR") : null}</td>
    //                         <td>{item.posAmount ? item.posAmount.toLocaleString("fa-IR") : null}</td>
    //                         <td>{item.storeAmount ? item.storeAmount.toLocaleString("fa-IR") : null}</td>
    //                         <td>{item.totalSumInSession ? item.totalSumInSession.toLocaleString("fa-IR") : null}</td>
    //                       </tr>
    //                     </>
    //                   ))}
    //                 </tbody>
    //                 <tfoot style={{ textAlign: "center", width: "8%", backgroundColor: "#c7e6ff" }}>
    //                   <tr>
    //                     <td colSpan="5" style={{ backgroundColor: "#c7e6ff" }}></td>
    //                     <td>{totals.cashAmount?.toLocaleString("fa-IR")}</td>
    //                     <td>{totals.creditAmount?.toLocaleString("fa-IR")}</td>
    //                     <td>{totals.posAmount?.toLocaleString("fa-IR")}</td>
    //                     <td>{totals.storeAmount?.toLocaleString("fa-IR")}</td>
    //                     <td>{totals.totalSumInSession?.toLocaleString("fa-IR")}</td>
    //                   </tr>
    //                 </tfoot>
    //               </Table>
    //             </div>
    //           </Card.Body>
    //         </Card>
    //       </Col>
    //     </Row>
    //   </>
    // );
  }
}
