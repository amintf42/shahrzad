import React from 'react';
import { Form, InputGroup, Modal, Button } from 'react-bootstrap';
import axios from 'axios';
import { getPickerUrl, getToken, makeCamelCase } from './utility';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as solid from '@fortawesome/free-solid-svg-icons';
import BootstrapTable from 'react-bootstrap-table-next';
import paginationFactory from 'react-bootstrap-table2-paginator';
export class DataPicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      options: {},
      value: 0,
      text: '',
      list: [],
      showModal: false,
      active: -1,
      condition: '',
      parentField: '',
    };
    this.initPicker();
    this.searchRef = React.createRef();
    this.searchKeyChanged = this.searchKeyChanged.bind(this);
    this.selectOption = this.selectOption.bind(this);
    this.openModal = this.openModal.bind(this);
    this.search = this.search.bind(this);
    this.clear = this.clear.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
  }
  columns = [];

  initPicker() {
    axios
      .get(getPickerUrl('Options', '?Picker=' + this.props.picker), {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        if (response.data.type === 0)
          this.setState({ options: response.data.result });
      });
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.value !== this.state.value) {
      this.setState({ value: nextProps.value });
      this.setValue(nextProps.value);
    }
  }

  setValue(value) {
    if (value == undefined || value === 0) this.setState({ text: '' });
    else
      axios
        .get(
          getPickerUrl(
            'ItemFor',
            '?Picker=' + this.props.picker + '&Key=' + value
          ),
          {
            headers: { Authorization: getToken() },
          }
        )
        .then((response) => {
          if (response.data.type === 0)
            this.setState({
              text: response.data?.result[
                makeCamelCase(this.state.options?.dataTextField)
              ]
                ? response.data?.result[
                    makeCamelCase(this.state.options?.dataTextField)
                  ]
                : null,
            });
        });
    this.setState({ list: [] });
  }

  searchKeyChanged(event) {
    const { value } = event.target;
    this.setState({ text: value });
    if (value.length >= 2) this.search(value);
  }

  selectOption(option) {
    this.setState({
      value: option[makeCamelCase(this.state.options.dataValueField)],
    });
    this.setState({
      text: option[makeCamelCase(this.state.options.dataTextField)],
    });
    this.setState({ list: [] });
    this.props.onChange(
      this.props.name,
      option[makeCamelCase(this.state.options.dataValueField)]
    );
    this.setState({ showModal: false });
  }

  openModal() {
    this.columns = this.state.options.fields.map((field, index) => ({
      dataField: makeCamelCase(field.dataField),
      text: field.caption,
    }));
    this.setState({ list: [], showModal: true });
    this.search(null);
  }

  search(key) {
    const condition = this.props.condition ? this.props.condition : null;
    const parentField = this.props.parentField ? this.props.parentField : null;
    axios
      .get(
        getPickerUrl(
          'List',
          '?Picker=' +
            this.props.picker +
            '&condition=' +
            condition +
            '&Key=' +
            key +
            `&parentField=${parentField}`
        ),
        { headers: { Authorization: getToken() } }
      )
      .then((response) => {
        if (response.data.type === 0)
          this.setState({ list: response.data.result });
      });
    this.setState({ active: -1 });
  }

  clear() {
    this.setState({ value: 0 });
    this.setState({ text: '' });
    this.setState({ list: [] });
    this.props.onChange(this.props.name, 0);
    this.setState({ showModal: false });
  }

  onKeyDown(event) {
    const { keyCode } = event;
    if (keyCode === 38)
      this.setState({
        active: this.state.active !== -1 ? this.state.active - 1 : -1,
      });
    if (keyCode === 40)
      this.setState({
        active:
          this.state.active !== this.state.list.length - 1
            ? this.state.active + 1
            : 0,
      });
    if (
      keyCode === 13 &&
      this.state.active >= 0 &&
      this.state.active < this.state.list.length
    )
      this.selectOption(this.state.list[this.state.active]);
  }
  rowEvents = {
    onClick: (e, row, rowIndex) => {
      this.setState({
        condition: e.target.innerHTML,
      });
    },
  };
  selectRow = {
    mode: 'radio',
    clickToSelect: true,
    hideSelectColumn: true,
    classes: 'selected-row',

    onSelect: (row, isSelect, rowIndex, e) => {
      this.selectOption(row);
    },
  };

  render() {
    return (
      <div style={{ position: 'relative' }}>
        <InputGroup>
          <Form.Control
            disabled={this.props.disabled}
            autoComplete="off"
            ref={this.props.ref}
            type="text"
            name={this.props.name}
            data-picker={this.props.picker}
            value={this.state.text}
            data-condition={this.state.condition}
            data-parentField={this.state.parentField}
            placeholder={'جستجوی ' + this.props.label}
            onChange={this.searchKeyChanged}
            onKeyDown={this.onKeyDown}
            required={this.props.required}
          />
          <Button
            className="rounded-0"
            disabled={this.props.disabled}
            variant="primary"
            onClick={this.openModal}
          >
            <FontAwesomeIcon icon={solid.faSearch} />
          </Button>
        </InputGroup>
        {this.state.list.length > 0 && !this.state.showModal && (
          <ul className="picker" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1000,
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: '4px',
            marginTop: '2px',
            padding: '0',
            listStyle: 'none',
            maxHeight: '200px',
            overflowY: 'auto'
          }}>
            {this.state.list.map((option, index) => (
              <li
                key={option.id}
                className={index == this.state.active ? 'active' : ''}
                onClick={() => {
                  this.selectOption(option);
                }}
                style={{
                  padding: '8px 12px',
                  cursor: 'pointer',
                  borderBottom: '1px solid #eee'
                }}
              >
                {option.title}
              </li>
            ))}
          </ul>
        )}
        <Modal
          show={this.state.showModal}
          onHide={() => this.setState({ showModal: false })}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>{'جستجوی پیشرفته ' + this.props.label}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <InputGroup className="mb-2">
              <Form.Control
                type="text"
                ref={this.searchRef}
                name="searchBox"
                placeholder={'جستجوی ' + this.props.label}
                onKeyDown={(e) => {
                  if (e.keyCode === 13)
                    this.search(this.searchRef.current.value);
                }}
              />
              <Button
                variant="outline-primary"
                onClick={() => this.search(this.searchRef.current.value)}
              >
                <FontAwesomeIcon icon={solid.faSearch} />
              </Button>
              <Button
                variant="outline-secondary"
                onClick={() => this.clear()}
              >
                <FontAwesomeIcon icon={solid.faEraser} />
              </Button>
            </InputGroup>
            <div
              onClick={() => {
                // this.setState({ showModal: false });
              }}
            >
              <BootstrapTable
                classes="grid"
                rowEvents={this.rowEvents}
                className="mt-3"
                keyField="id"
                data={this.state.list}
                columns={this.columns}
                selectRow={this.selectRow}
                pagination={paginationFactory()}
              />
            </div>
          </Modal.Body>
        </Modal>
      </div>
    );
  }
}
