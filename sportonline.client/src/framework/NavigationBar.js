import react from "react";
import {
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Form,
  ButtonGroup,
  Button,
} from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { getFullName, getUserName } from "../framework/utility";

export const NavigationBar = () => (
  <Navbar collapseOnSelect expand="lg" variant="dark">
    <Container>
      <Navbar.Brand href="/">ADRIAN LOGO</Navbar.Brand>
      <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      <Navbar.Collapse id="responsive-navbar-nav">
        {!!getUserName() ? (
          <Nav className="me-auto">
            <Nav.Link href="/">
              <FontAwesomeIcon icon={solid.faHome} /> داشبورد
            </Nav.Link>
            <NavDropdown
              title={
                <>
                  <FontAwesomeIcon icon={solid.faIdCardAlt} /> عملیات
                </>
              }
              id="collasible-nav-dropdown"
            >
              <NavDropdown.Item href="/MemberPermit">
                <FontAwesomeIcon icon={solid.faIdCardAlt} /> صدور کارت عضویت
              </NavDropdown.Item>
              <NavDropdown.Item href="/CheckPermit">
                <FontAwesomeIcon icon={solid.faQrcode} /> کنترل کارت عضویت
              </NavDropdown.Item>
              <NavDropdown.Item href="/EntranceCard">
                <FontAwesomeIcon icon={solid.faIdCardAlt} /> صدور مجوز موردی
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown
              title={
                <>
                  <FontAwesomeIcon icon={solid.faFileInvoiceDollar} /> مدیریت
                  اطلاعات
                </>
              }
              id="collasible-nav-dropdown"
            >
              <NavDropdown.Item href="/MemberManager">
                <FontAwesomeIcon icon={solid.faUsers} /> مدیریت اعضا
              </NavDropdown.Item>
              <NavDropdown.Item href="/PermitTypeManager">
                <FontAwesomeIcon icon={solid.faFileInvoiceDollar} /> مدیریت مجوز
              </NavDropdown.Item>
              <NavDropdown.Item href="/CardManager">
                <FontAwesomeIcon icon={solid.faFileInvoiceDollar} /> مدیریت کارت
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/TransactionManager">
                <FontAwesomeIcon icon={solid.faFileInvoiceDollar} /> تراکنش
              </NavDropdown.Item>
              <NavDropdown.Item href="/PermitManager">
                <FontAwesomeIcon icon={solid.faIdCard} /> مدیریت کارت عضویت
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown
              title={
                <>
                  <FontAwesomeIcon icon={solid.faAddressBook} /> گزارشات
                </>
              }
              id="collasible-nav-dropdown"
            >
              <NavDropdown.Item href="/MemberReport">
                <FontAwesomeIcon icon={solid.faAddressBook} /> گزارش اعضا
              </NavDropdown.Item>
              <NavDropdown.Item href="/PermitReport">
                <FontAwesomeIcon icon={solid.faAddressBook} /> گزارش کارت عضویت
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown
              title={
                <>
                  <FontAwesomeIcon icon={solid.faShieldAlt} /> امنیت
                </>
              }
              id="collasible-nav-dropdown"
            >
              <NavDropdown.Item href="/RoleManager">
                <FontAwesomeIcon icon={solid.faUsers} /> مدیریت نقش
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        ) : (
          <Nav></Nav>
        )}
        <Nav>
          {!!getUserName() ? (
            <Nav.Item>
              <Button onClick={() => localStorage.clear()}>
                {" "}
                <FontAwesomeIcon icon={solid.faSignOutAlt} /> خروج |{" "}
                {getFullName()}{" "}
              </Button>
            </Nav.Item>
          ) : (
            <Nav.Link href="/Authenticate">
              <FontAwesomeIcon icon={solid.faSignInAlt} /> ورود به سامانه{" "}
            </Nav.Link>
          )}
          <Nav.Link href="#deets">
            <FontAwesomeIcon icon={solid.faQuestionCircle} /> راهنما
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);
