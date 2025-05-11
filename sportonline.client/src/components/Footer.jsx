import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import "../assets/css/footer.css";
function Footer() {
  return (
    <Container fluid>
      <Row>
        <Card className="card-big mt-3">
          <Card.Body>
            <Row>
              <Col lg={9}>
                <Row className="row" style={{ width: "100%" }}>
                  <Col>
                    <h5 className="text-dark mb-3">
                      {" "}
                      سازمان ورزش شهرداری تهران
                    </h5>
                    <ul className="nav flex-column">
                      <li className="nav-item mb-2">
                        <a
                          href="https://varzesh.tehran.ir"
                          className="nav-link p-0 text-muted"
                        >
                          {/* <FontAwesomeIcon icon={solid.faSortAlphaUp} />{' '} */}
                          varzesh.tehran.ir
                        </a>
                      </li>
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted">
                          <FontAwesomeIcon icon={solid.faMailBulk} />
                          ایمیل : info.varzesh@tehran.ir
                        </a>
                      </li>
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted">
                          <FontAwesomeIcon icon={solid.faPhone} /> تلفن
                          :96021300, 4-66051551 , 3-66036151
                        </a>
                      </li>
                      <li className="nav-item mb-2">
                        <p className="nav-link p-0 text-muted">
                          <FontAwesomeIcon icon={solid.faLocation} />
                          خیابان آزادی - تقاطع یادگار امام - جنب شهرداری منطقه
                          10 - کوچه شهید مشعوف - سازمان ورزش شهرداری تهران
                        </p>
                      </li>
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted"></a>
                      </li>
                    </ul>
                  </Col>

                  <Col>
                    <h5 className="text-dark mb-3">پیوندها</h5>
                    <ul className="nav flex-column">
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted">
                          وزارت ورزش و جوانان
                        </a>
                      </li>
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted">
                          معاونت امور اجنماعی و فرهنگی شهرداری تهران
                        </a>
                      </li>
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted">
                          اداره کل دفتر شهردار
                        </a>
                      </li>
                      <li className="nav-item mb-2">
                        <a href="#" className="nav-link p-0 text-muted">
                          فدراسیون ها
                        </a>
                      </li>
                    </ul>
                  </Col>
                  {/* <div className="col-md-5 offset-md-1 mb-3">
            <form>
              <h5>Subscribe to our newsletter</h5>
              <p>Monthly digest of what's new and exciting from us.</p>
              <div className="d-flex flex-column flex-sm-row w-100 gap-2">
                <label
                  htmlFor="newsletter1"
                  className="visually-hidden"
                >
                  Email address
                </label>
                <input
                  id="newsletter1"
                  type="text"
                  className="form-control"
                  placeholder="Email address"
                />
                <button
                  className="btn btn-primary"
                  type="button"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div> */}
                </Row>
              </Col>
              <Col lg={3}>
                <div>
                  <div style={{ margin: "10px" }}>
                    <img src={require("../assets/logo/logo.png")} alt="" />
                  </div>
                  <strong className="mt-2">سازمان ورزش شهرداری تهران</strong>
                </div>
              </Col>
            </Row>

            <div className="d-flex flex-column flex-sm-row justify-content-between py-4 my-4 border-top">
              <p>
                {" "}
                کلیه حقوق استفاده از سیستم ورزش متعلق به "سازمان فناوری شهرداری
                تهران " است.
              </p>
              <ul className="list-unstyled d-flex">
                <li className="ms-3">
                  <a className="link-dark" href="#"></a>
                </li>
                <li className="ms-3">
                  <a className="link-dark" href="#">
                    <svg className="bi" width={24} height={24}>
                      <use xlinkHref="#instagram" />
                    </svg>
                  </a>
                </li>
                <li className="ms-3">
                  <a className="link-dark" href="#">
                    <svg className="bi" width={24} height={24}>
                      <FontAwesomeIcon
                        icon={solid.faSignsPost}
                        className="ml-3 mr-3"
                        style={{ marginLeft: "8px" }}
                      />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </Card.Body>
        </Card>
      </Row>
    </Container>
  );
}

export default Footer;
