import React from "react";
import { Container } from "react-bootstrap";
import { NavigationBar } from "../framework/NavigationBar";
import * as solid from "@fortawesome/free-solid-svg-icons";
import * as brands from "@fortawesome/free-brands-svg-icons";
import * as regular from "@fortawesome/free-regular-svg-icons";

const Layout = (props) => (
  <>
    <header className="sticky-top">
      <NavigationBar />
    </header>
    <main>
      <Container className="place">{props.children}</Container>
    </main>
    <footer className="fixed-bottom py-3 mt-0 bg-light">
      <Container>
        Design by <a href="http://www.adriansystem.com">Adrian System Co</a>
      </Container>
    </footer>
  </>
);
export default Layout;
