import React, {useEffect, useState} from "react";
import axios from "axios";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import {Accordion, CardGroup, Card, Col, Container, Row, Form, InputGroup, Tabs, Tab} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {Link, useNavigate} from "react-router-dom";
import "../assets/css/card.css";
import Header from "./Header";
import FilterCard from "./FilterCard";
import useCallApi from "../Hooks/useCallApi";
import {useSelector} from "react-redux";
import HeaderSection from "./HeaderSection";
function AllCards() {
  const {list, loading, regionData} = useSelector((state) => state.complex);

  return (
    <>
      <HeaderSection />
      <Container dir="rtl" fluid style={{marginTop: "50px"}}>
        <Row className="layout row wrap mt-5">
          <Col lg={12}>
            <Card className="flex xs12 pa-1">
              <Card.Body className=" pa-2 text-xs-center v-card v-sheet theme--light">
                <span className="m-3">مرتب سازی بر اساس:</span>{" "}
                <Button variant="outline-success">
                  <span className="v-btn__content">محبوب ترین</span>
                </Button>{" "}
                <Button variant="outline-success" className="v-btn v-btn--text theme--light v-size--default">
                  <span className="v-btn__content">ارزان ترین</span>
                </Button>{" "}
                <Button variant="outline-success" className="v-btn v-btn--text theme--light v-size--default">
                  <span className="v-btn__content">گران ترین</span>
                </Button>{" "}
                <Button variant="outline-success" className="v-btn v-btn--text theme--light v-size--default">
                  <span className="v-btn__content">جدیدترین</span>
                </Button>
                <Form>
                  <InputGroup className="mb-3 mt-3">
                    <Form.Control type="text" className="text-dark" placeholder="جستجوی نام مجموعه....  " />
                    <Button variant="outline-success" style={{borderRadius: "10px"}} type="submit">
                      جستجو
                    </Button>
                  </InputGroup>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col lg={3}>
            <FilterCard />
          </Col>
          <Col lg={9}>
            <Card>
              <Card.Body className="card-big">
                <Tabs defaultActiveKey="home" transition={false} id="noanim-tab-example" className="mb-3">
                  <Tab
                    eventKey="home"
                    title={
                      <>
                        <FontAwesomeIcon icon={solid.faTableCellsLarge} />
                      </>
                    }>
                    <Row>
                      {list.map((item, index) => {
                        return (
                          <Col lg={4} md={6} xs={12} key={index}>
                            <Link to={`/details/${item.id}`} style={{textDecoration: "none", color: "black"}}>
                              <Card
                                className="mx-auto mb-4 card-common "
                                style={{
                                  minHeight: 350,
                                  maxWidth: 400,
                                  borderRadius: 10,
                                }}>
                                <Card.Img variant="top" src={item.complexType === "آبی" ? require("../assets/images/banihashem.JPG") : require("../assets/images/jahanpoor.JPG")} style={{height: 200, objectFit: "cover"}} />
                                <div className="ribbon2 font-weight-thin"></div>
                                <div
                                  className="text-center white black--text pa-1"
                                  style={{
                                    borderRadius: 50,
                                    fontSize: "small",
                                  }}>
                                  <i className="fas fa-star text-warning" style={{fontSize: 16}} />
                                </div>
                                <Card.Body>
                                  <Card.Title
                                    style={{
                                      color: "black",
                                      fontWeight: "bold",
                                    }}>
                                    {item.title}
                                  </Card.Title>
                                  <Card.Text>
                                    <i className="fas fa-map-marker-alt mr-2" />
                                    {item.address}
                                  </Card.Text>
                                  <Card.Text>تلفن {item.phone}</Card.Text>
                                </Card.Body>
                              </Card>
                            </Link>
                          </Col>
                        );
                      })}
                    </Row>
                  </Tab>
                  <Tab
                    eventKey="profile"
                    title={
                      <>
                        <FontAwesomeIcon icon={solid.faList} />
                      </>
                    }>
                    <Accordion defaultActiveKey="0">
                      <Row>
                        <Col Col lg={12}>
                          <>
                            <Row>
                              {regionData?.map((item, index) => {
                                return (
                                  <Accordion.Item eventKey={item.region}>
                                    <Accordion.Header>منطقه : {item.region}</Accordion.Header>
                                    <Accordion.Body>
                                      <Row>
                                        {item.items.map((item, index) => {
                                          return (
                                            <Col md={4} xs={12} key={index}>
                                              <Link
                                                to={`/details/${item.id}`}
                                                style={{
                                                  textDecoration: "none",
                                                  color: "black",
                                                }}>
                                                <Card
                                                  className="mx-auto mb-4 card-common"
                                                  style={{
                                                    minHeight: 350,
                                                    maxWidth: 400,
                                                    borderRadius: 10,
                                                  }}>
                                                  <Card.Img
                                                    variant="top"
                                                    src={item.complexType === "آبی" ? require("../assets/images/banihashem.JPG") : require("../assets/images/jahanpoor.JPG")}
                                                    style={{
                                                      height: 200,
                                                      objectFit: "cover",
                                                    }}
                                                  />
                                                  <div className="ribbon2 font-weight-thin"></div>
                                                  <div
                                                    className="text-center white black--text pa-1"
                                                    style={{
                                                      borderRadius: 50,
                                                      fontSize: "small",
                                                    }}>
                                                    <i className="fas fa-star text-warning" style={{fontSize: 16}} />
                                                  </div>
                                                  <Card.Body>
                                                    <Row>
                                                      <Col>
                                                        <Card.Title
                                                          style={{
                                                            color: "black",
                                                          }}>
                                                          {item.title}
                                                        </Card.Title>
                                                      </Col>
                                                      <Col>
                                                        <Card.Text>تلفن :{item.phone}</Card.Text>
                                                      </Col>
                                                    </Row>
                                                    <Row>
                                                      <Card.Text>
                                                        <FontAwesomeIcon
                                                          icon={solid.faMapMarkerAlt}
                                                          className="ml-3 mr-3"
                                                          style={{
                                                            marginLeft: "8px",
                                                          }}
                                                        />

                                                        {item.address}
                                                      </Card.Text>
                                                    </Row>
                                                  </Card.Body>
                                                </Card>
                                              </Link>
                                            </Col>
                                          );
                                        })}
                                      </Row>
                                    </Accordion.Body>
                                  </Accordion.Item>
                                );
                              })}
                            </Row>
                          </>
                        </Col>
                      </Row>
                    </Accordion>
                  </Tab>
                </Tabs>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <div id="end" className="layout">
          <div className="flex sm12">
            <div className="v-card v-sheet theme--light">
              <div className="layout">
                <div className="flex blue-grey--text"></div>{" "}
                <div className="flex text-xs-center pa-3">
                  {list.length}/{list.slice(0, 6).length}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="v-dialog__container">{/**/}</div> <div className="v-dialog__container">{/**/}</div> <div className="v-dialog__container">{/**/}</div>{" "}
        <button type="button" className="v-btn v-btn--bottom v-btn--is-elevated v-btn--fab v-btn--fixed v-btn--has-bg v-btn--right v-btn--round theme--dark v-size--default primary" style={{display: "none"}}>
          <span className="v-btn__content">
            <i aria-hidden="true" className="v-icon notranslate fa fa-filter theme--dark" />
          </span>
        </button>
      </Container>
    </>
  );
}

export default AllCards;
