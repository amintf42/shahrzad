import React from "react";
import { Col, Container, Row } from "react-bootstrap";

import NavigationBar from "./NavigationBar";

class Layout extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      isOpen: false,
      isMobile: true,
    };
    this.previousWidth = -1;
  }

  updateWidth() {
    const width = window.innerWidth;
    const widthLimit = 576;
    const isMobile = width <= widthLimit;
    const wasMobile = this.previousWidth <= widthLimit;
    if (isMobile !== wasMobile) {
      this.setState({
        isOpen: !isMobile,
      });
    }
    this.previousWidth = width;
  }
  componentDidMount() {
    this.updateWidth();
    window.addEventListener("resize", this.updateWidth.bind(this));
  }
  componentWillUnmount() {
    window.removeEventListener("resize", this.updateWidth.bind(this));
  }

  toggle = () => {
    this.setState({ isOpen: !this.state.isOpen });
  };
  render() {
    return (
      <Container fluid>
        <Row>
          <Col sm={2}>
            <NavigationBar />
          </Col>
          <Col lg={10} md={10} sm={10} sx={10}>
            {this.props.children}
          </Col>
        </Row>
      </Container>
    );
  }
}
export default Layout;
