import React from "react";
import { Button, Modal, Form, Col, Row, InputGroup } from "react-bootstrap";

function CustomModal({
  show,
  handleClose,
  title,
  onSubmit,
  formState,
  onChangeHandler,
}) {
  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col lg={6} md={6}>
              <Form.Group className="mb-3">
                <Form.Label>نام کاربر</Form.Label>
                <InputGroup>
                  <Form.Control
                    onChange={onChangeHandler}
                    name="userName"
                    value={formState?.userName}
                  />
                </InputGroup>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>وضعیت</Form.Label>
                <InputGroup className="mb-3">
                  <Form.Select
                    onChange={onChangeHandler}
                    className="custom-select"
                    name="active"
                    value={formState?.active}
                  >
                    <option value={true}>فعال</option>
                    <option value={false}> غیرفعال</option>
                  </Form.Select>
                </InputGroup>
              </Form.Group>

              <Form.Group className="mt-3">
                <Form.Label>اختصاص</Form.Label>
                <InputGroup>
                  <Form.Select
                    onChange={onChangeHandler}
                    name="type"
                    className="custom-select"
                    value={formState?.type}
                  >
                    <option value="ENT_ROLE">نقش</option>
                    <option value="ENT_GROUP"> گروه</option>
                    <option value="ENT_USER"> کاربر</option>
                  </Form.Select>
                </InputGroup>
              </Form.Group>
            </Col>
            <Col lg={6} md={6}>
              <Form.Group className="mb-3">
                <Form.Label>نقش</Form.Label>
                <InputGroup>
                  <Form.Control
                    onChange={onChangeHandler}
                    name="endpointName"
                    value={formState?.endpointName}
                  />
                </InputGroup>
              </Form.Group>
              <Form.Group>
                <Form.Label>دسترسی</Form.Label>
                <InputGroup className="mb-3">
                  <Form.Select
                    onChange={onChangeHandler}
                    name="hasAccess"
                    className="custom-select"
                    value={formState?.hasAccess}
                  >
                    <option value={true}>دارد</option>
                    <option value={false}> ندارد</option>
                  </Form.Select>
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          بستن
        </Button>
        <Button variant="primary" onClick={onSubmit}>
          ذخیره
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default CustomModal;
