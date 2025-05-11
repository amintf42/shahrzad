import react from "react";
import {
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Row,
  Form,
  ButtonGroup,
  Button,
  Col,
  Accordion,
  Modal,
} from "react-bootstrap";

import "../asset/style/main.css";
// import './navigationBar.css';
import React from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { getFullName, getToken, getUrl, getUserName } from "./utility";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";

import { useEffect, useContext, useState } from "react";
import axios from "axios";
import { MyContext } from "../Store";
function NavigationBar(props) {
  const location = useLocation();
  const history = useHistory();
  const [confirm, setConfirm] = useState(false);
  const context = React.useContext(MyContext);
  useEffect(() => {}, []);

  setTimeout(() => {
    const data = context.filter((item) => {
      return item.parentId === 1 && item.isAccessible && item.isInMenu;
    });
  }, 200);
  return (
    <div className="topnav">
      <Nav className="navbar navbar-expand-md navbar-light">
        <Navbar.Collapse id="mynav">
          <Container fluid>
            <Row>
              {localStorage.getItem("user") ? (
                <Col
                  // style={{ overflowY: 'scroll' }}
                  xl={2}
                  lg={2}
                  md={2}
                  sm={2}
                  className=" sidebar fixed-top"
                >
                  <ul
                    style={{ marginTop: "60px" }}
                    className="nav-bar  list-unstyled flex-column "
                  >
                    <Accordion>
                      {JSON.parse(localStorage.getItem("menu"))
                        ?.filter((item) => {
                          return (
                            item.parentId === 1 &&
                            item.isAccessible &&
                            item.isInMenu
                          );
                        })
                        .map((item, index) => {
                          return (
                            <Accordion.Item
                              className=" bg-dark"
                              eventKey={index}
                            >
                              <Accordion.Header>
                                <h6> {item.title}</h6>
                              </Accordion.Header>
                              <Accordion.Body>
                                {JSON.parse(localStorage.getItem("menu"))
                                  ?.map((el, inx) => {
                                    return el;
                                  })
                                  .filter((data) => {
                                    return (
                                      data.parentId === item.id &&
                                      data.isAccessible &&
                                      data.isInMenu
                                    );
                                  })
                                  .map((element) => {
                                    return (
                                      <Nav.Item
                                        className={
                                          location.pathname ==
                                            element.physicalPath && "current"
                                        }
                                      >
                                        <Link
                                          to={element.physicalPath}
                                          className="nav-link text-white  mb-2"
                                        >
                                          <i className="fas fa-home fa-lg ml-3" />
                                          {element.title}
                                        </Link>
                                      </Nav.Item>
                                    );
                                  })}
                              </Accordion.Body>
                            </Accordion.Item>
                          );
                        })}
                    </Accordion>
                  </ul>
                </Col>
              ) : (
                <></>
              )}
              <Col className="  mr-auto fixed-top py-2 top-navbar nav_top">
                <Row>
                  <Col md={4}>
                    <Link style={{ textDecoration: "none" }} to={"/"}>
                      {/* <h4 className="text-light"> سامانه انبار داری پارچه</h4> */}
                      <h4 className="text-light">
                        {" "}
                        سامانه سلکا{" "}
                        <span style={{ marginRight: "15px" }}>
                          فروشگاه{" "}
                          {JSON.parse(localStorage.getItem("user")).storeTitle}{" "}
                        </span>
                      </h4>
                    </Link>
                  </Col>

                  <Col md={8}>
                    <Nav className="navbar-nav flex-row justify-content-between">
                      <Nav.Item className="nav-item">
                        <a href className="nav-link">
                          <i className="fas fa-comments fa-lg text-muted" />
                        </a>
                      </Nav.Item>
                      <Nav.Item className="nav-item">
                        <a href className="nav-link">
                          <i className="fas fa-bell fa-lg text-muted" />
                        </a>
                      </Nav.Item>
                      <li className="nav-item mr-md-auto text-light">
                        <Nav>
                          {localStorage.getItem("user") ? (
                            <>
                              <Nav.Item>
                                <Button
                                  variant="danger"
                                  onClick={() => {
                                    // localStorage.clear();
                                    // setTimeout(() => {
                                    //   history.push('/Authenticate');
                                    // }, 500);
                                    setConfirm((x) => true);
                                  }}
                                >
                                  {" "}
                                  <FontAwesomeIcon
                                    icon={solid.faSignOutAlt}
                                  />{" "}
                                  خروج / {getFullName()}
                                </Button>
                              </Nav.Item>
                            </>
                          ) : (
                            <Nav.Link href="/Authenticate">
                              <FontAwesomeIcon icon={solid.faSignInAlt} /> ورود
                              به سامانه{" "}
                            </Nav.Link>
                          )}
                          <Nav.Link href="#deets">
                            <FontAwesomeIcon icon={solid.faQuestionCircle} />{" "}
                            راهنما
                          </Nav.Link>
                        </Nav>
                      </li>
                    </Nav>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Container>
        </Navbar.Collapse>
      </Nav>
      <Modal
        size="lg"
        show={confirm}
        onHide={() => {
          setConfirm((x) => true);
        }}
      >
        <Modal.Body>
          <h5 style={{ textAlign: "center" }}>از سیستم خارج میشوید؟ </h5>
        </Modal.Body>
        <Modal.Footer>
          <ButtonGroup>
            <Button
              onClick={() => {
                localStorage.clear();
                setTimeout(() => {
                  history.push("/Authenticate");
                }, 500);
                setTimeout(() => {
                  setConfirm((x) => true);
                }, 300);
              }}
              variant="success"
            >
              تایید
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirm((x) => false);
              }}
            >
              انصراف
            </Button>
          </ButtonGroup>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default NavigationBar;
