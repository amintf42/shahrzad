import React, { useState } from "react";
import {
  Card,
  Col,
  Container,
  Form,
  FormGroup,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { Button } from "@mui/material";
import Header from "./Header";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import axios from "axios";
import HeaderSection from "./HeaderSection";
function InQuery() {
  const [mobile, setMobile] = useState("");
  const [list, setList] = useState([]);

  const getTicketList = () => {
    axios
      .get(`getcomplex/TicketList?mobileNumber=${mobile}`, {
        headers: {
          Authorization: JSON.parse(localStorage.getItem("token")),
        },
      })
      .then((res) => {
        setList(res.data.resultData.result);
      });
  };
  return (
    <>
      <HeaderSection />
      <Container fluid style={{ marginTop: "50px" }}>
        <Row>
          <Card className="card-big ">
            <Card.Header className="mt-3" style={{ textAlign: "center" }}>
              استعلام بلیت خریداری شده
            </Card.Header>
            <Card.Body>
              <Row>
                <Col className="mx-auto" sm="4">
                  <FormGroup className="mt-3">
                    <Form.Label column>تلفن همراه</Form.Label>
                    <Col>
                      <Form.Control
                        className="form-control text-dark"
                        onChange={(e) => {
                          setMobile(e.target.value);
                        }}
                        style={{ color: "black" }}
                      />
                    </Col>
                  </FormGroup>
                </Col>
              </Row>
            </Card.Body>
            <Card.Footer>
              <Row>
                <Button
                  onClick={() => {
                    getTicketList();
                  }}
                >
                  استعلام
                </Button>
              </Row>
            </Card.Footer>
          </Card>
        </Row>

        <Row className="mt-3">
          <Card>
            <Card.Body>
              <Table striped style={{ marginTop: "10px" }}>
                <thead>
                  <tr>
                    <th>نام مجموعه</th>
                    <th>رشته</th>
                    <th>تعداد</th>
                    <th>مبلخ</th>
                    <th>تاریخ</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((item, index) => (
                    <tr>
                      <td>{item.complexTitle}</td>
                      <td>{item.fieldTitle}</td>
                      <td>{item.count}</td>
                      <td>{item.payAmount}</td>
                      <td>{item.ticketDatePersian}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Row>
      </Container>
    </>
  );
}

export default InQuery;
