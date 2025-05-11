import React from "react";
import { Modal, Button, Form, Row, ButtonGroup } from "react-bootstrap";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory from "react-bootstrap-table2-paginator";
import axios from "axios";
import { getUrl, getToken } from "./utility";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { BaseComponent } from "./BaseComponent";
export class BaseInlineManagement extends BaseComponent {
  constructor(props) {
    super(props);
    this.state = {
      list: [],
      showModal: false,
      isEdit: false,
      item: {},
      pickers: {},
      isLoading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.fetchItems();
  }

  fetchItems = async () => {
    try {
      const response = await axios.get(getUrl(this.apiName, "List"));
      this.setState({ list: response.data.result.data, isLoading: false });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  };

  handleShow = (item = {}) => {
    this.setState({
      showModal: true,
      isEdit: !!item.id,
      item: item,
    });
  };

  handleClose = () => {
    this.setState({ showModal: false, item: {} });
  };

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState((prevState) => ({
      item: { ...prevState.item, [name]: value },
    }));
  };

  handleSubmit = async (event) => {
    event.preventDefault();
    const { item, isEdit } = this.state;
    const url = isEdit ? `${this.apiName}/update` : `${this.apiName}/insert`;

    try {
      await axios.post(url, item);
      this.handleClose();
      this.fetchItems();
    } catch (error) {
      this.setState({ error });
    }
  };

  handleDelete = async (id) => {
    if (window.confirm("آیا از حذف اطلاعات اطمینان دارید؟")) {
      try {
        await axios.delete(`${this.apiName}/delete/${id}`);
        this.fetchItems();
      } catch (error) {
        this.setState({ error });
      }
    }
  };

  handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      this.handleShow(row);
    }
  };

  showDetail = (id) => {
    const { parentId } = this.state;

    if (parentId === 0) {
      this.showMessage(
        "warning",
        "رکورد اصلی انتخاب نشده است",
        "لطفا ابتدا رکورد اصلی را انتخاب نمایید."
      );
      return;
    }

    if (id === 0) {
      this.setState({ submitted: false });
    }

    //const filter = `?ListParentId=${parentId}`;

    axios
      .get(getUrl(this.apiName, "Detail", id))
      .then((response) => {
        if (response.data.Type === 2) {
          this.showExecutionResult(response.data);
          return;
        }
        this.setState({
          item: response.data.result,
          isEdit: id !== 0,
          showModal: true,
        });
      })
      .catch((error) => {
        this.showMessage("danger", "اشکال در فراخوانی سرور", error.statusText);
      });
  };

  render() {
    const { items, showModal, isEdit, isLoading, error } = this.state;
    const selectRow = {
      mode: "radio",
      clickToSelect: true,
      hideSelectColumn: true,
      classes: "selected-row",
      onSelect: (row, isSelect, rowIndex, e) => {
        this.showDetail(row.id);
      },
    };
    if (isLoading) return <div>Loading...</div>;

    return (
      <div className="row clearfix">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error.message}
          </div>
        )}
        <div className="col-12">
          <BootstrapTable
            striped
            bordered
            hover
            classes="table table-custom table-hover"
            keyField="id"
            data={this.state.list || []}
            columns={this.columns}
            pagination={paginationFactory()}
            selectRow={selectRow}
          />
          <Button variant="primary" onClick={() => this.handleShow()}>
            افزودن
          </Button>
        </div>

        <Modal show={showModal} onHide={this.handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>{isEdit ? "ویرایش" : "افزودن"}</Modal.Title>
          </Modal.Header>
          <Form onSubmit={this.handleSubmit}>
            <Modal.Body>
              <Form
                ref={this.formRef}
                noValidate
                validated={this.state.validated}
              >
                {this.renderForm()}
                <Row>
                  <ButtonGroup
                    aria-label="Manage Buttons"
                    className="float-left"
                  >
                    {this.state.item.id > 0 ? (
                      <>
                        <Button
                          variant="outline-primary"
                          type="button"
                          onClick={() => {
                            this.updateItem();
                          }}
                        >
                          <FontAwesomeIcon icon={solid.faEdit} /> ثبت
                        </Button>
                        <Button
                          variant="outline-danger"
                          type="button"
                          onClick={() => this.deleteItem()}
                        >
                          <FontAwesomeIcon icon={solid.faTrash} /> حذف
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline-primary"
                        type="button"
                        onClick={() => {
                          this.insertItem();
                        }}
                      >
                        <FontAwesomeIcon icon={solid.faPlus} /> ایجاد
                      </Button>
                    )}
                    <Button
                      variant="outline-secondary"
                      type="button"
                      onClick={() => {
                        window.location.reload();
                      }}
                    >
                      <FontAwesomeIcon icon={solid.faUndo} /> انصراف
                    </Button>
                  </ButtonGroup>
                </Row>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={this.handleClose}>
                Close
              </Button>
              <Button variant="primary" type="submit">
                {isEdit ? "Save Changes" : "Add Item"}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </div>
    );
  }
}
