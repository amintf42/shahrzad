import React, { useState, ReactDOM } from "react";
import { BaseComponent } from "../framework/BaseComponent";
import axios from "axios";
import {
  Row,
  Col,
  Form,
  ButtonGroup,
  Button,
  Card,
  Accordion,
  Alert,
} from "react-bootstrap";
import BootstrapTable from "react-bootstrap-table-next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import paginationFactory from "react-bootstrap-table2-paginator";
import { getUrl, getToken } from "./utility";

export class BaseListComponent extends BaseComponent {
  constructor(props) {
    super(props);
    this.state = { list: [], search: {}, alert: {}, pickers: {} };
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleSearchDateChange = this.handleSearchDateChange.bind(this);
    this.handleSearchSelectChange = this.handleSearchSelectChange.bind(this);
  }

  componentDidMount() {
    this.showList();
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
    this.setState({ search: {} });
    this.showList();
  }

  showList() {
    var predicate = this.getSearch();
    var filter = this.props.location.search;
    if (filter === undefined || filter === null || filter.length <= 0)
      filter = "?" + predicate;
    else filter += "&" + predicate;
    axios
      .get(getUrl(this.apiName, "List") + filter, {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        if (response.data.statusCode == 401)
          this.props.history.push("/Authenticate");
        if (response.data.type === 2) this.showExecutionResult(response.data);
        else this.setState({ list: response.data.result });
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  handleSearchChange(event) {
    const { name, value, type } = event.target;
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

  selectRow = {
    mode: "radio",
    clickToSelect: true,
    hideSelectColumn: true,
    classes: "selected-row",
  };

  render() {
    return (
      <>
        {this.renderAlarm()}
        <Row className="mt-3">
          <Col md={12} lg={12} className="manage-list">
            <Card bg="light">
              <Card.Body>
                <Card.Title>گزارش {this.entityName}</Card.Title>
                <Accordion className="mb-3" bg="light">
                  <Accordion.Item eventKey="0" flush>
                    <Accordion.Header>
                      جستجوی {this.entityName}
                    </Accordion.Header>
                    <Accordion.Body>
                      {this.renderSearch()}
                      <ButtonGroup
                        aria-label="Search Buttons"
                        className="text-center mb-3"
                      >
                        <Button
                          variant="outline-primary"
                          type="button"
                          onClick={() => this.showList()}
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
                <BootstrapTable
                  classes="grid"
                  className="mt-3"
                  keyField="id"
                  data={this.state.list}
                  columns={this.columns}
                  selectRow={this.selectRow}
                  pagination={paginationFactory()}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </>
    );
  }
}
