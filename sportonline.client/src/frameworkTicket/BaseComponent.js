import React from "react";
import axios from "axios";

import { getPickerUrl, makeCamelCase, getToken } from "./utility";
import { ToastContainer, toast, Zoom } from "react-toastify";

export class BaseComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = { alert: {} };
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleNumberChange = this.handleNumberChange.bind(this);
    this.handleDateChange = this.handleDateChange.bind(this);
    this.handleSelectChange = this.handleSelectChange.bind(this);
    this.handleFloatChange = this.handleFloatChange.bind(this);
    this.handlePickerChange = this.handlePickerChange.bind(this);
  }

  // showMessage(type, caption, message) {
  //   var variant =
  //     type === 0
  //       ? 'success'
  //       : type === 1
  //       ? 'warning'
  //       : type === 2
  //       ? 'danger'
  //       : 'info';
  //   this.setState({
  //     alert: { variant, caption, message: JSON.stringify(message) },
  //   });
  //   setTimeout(() => {
  //     this.setState({ alert: {} });
  //   }, 5000);
  // }

  showMessage(type, message) {
    if (type == 2) {
      toast.error(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else if (type == 0) {
      toast.success(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else {
      toast.warning(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    }
  }
  showExecutionResult(result) {
    this.showMessage(result.type, result.message);
  }

  handleInputChange(event) {
    const { name, value } = event.target;
    this.setState({ item: { ...this.state.item, [name]: value } });
  }
  handleNumberChange(event) {
    const { name, value } = event.target;
    this.setState({ item: { ...this.state.item, [name]: parseInt(value) } });
  }

  handleFloatChange(event) {
    const { name, value } = event.target;
    this.setState({ item: { ...this.state.item, [name]: parseFloat(value) } });
  }
  handleDateChange(value, name) {
    this.setState({
      item: {
        ...this.state.item,
        [name]: value === "" ? "" : value.toDate().toISOString(),
      },
    });
  }

  handleSelectChange(event) {
    const { name, value } = event.target;
    this.setState({ item: { ...this.state.item, [name]: parseInt(value) } });
  }

  handlePickerChange(name, value) {
    this.setState({ item: { ...this.state.item, [name]: parseInt(value) } });
  }

  bindText(value) {
    return typeof value === "string" ? value : "";
  }
  bindNumber(value) {
    return value;
  }
  bindSelect(value) {
    return value;
  }
  bindPicker(value) {
    return value;
  }
  bindDate(value) {
    var date = new Date(value);
    return date instanceof Date && !isNaN(date) && date.getFullYear() > 1900
      ? date
      : "";
  }

  initEnumerable(enumerable) {
    axios
      .get(getPickerUrl("Enumerable", "/" + enumerable), {
        headers: { Authorization: getToken() },
      })
      .then((response) => {
        if (response.data.type === 2) this.showExecutionResult(response.data);
        else {
          this.setState((p) => ({
            ...p,
            pickers: {
              ...p.pickers,
              [enumerable]: { ...p.pickers[enumerable], dataValueField: "id" },
            },
          }));
          this.setState((p) => ({
            ...p,
            pickers: {
              ...p.pickers,
              [enumerable]: {
                ...p.pickers[enumerable],
                dataTextField: "title",
              },
            },
          }));
          this.setState((p) => ({
            ...p,
            pickers: {
              ...p.pickers,
              [enumerable]: {
                ...p.pickers[enumerable],
                list: response.data.result,
              },
            },
          }));
        }
      })
      .catch((error) => {
        // this.showMessage(2, 'اشکال در فراخوانی سرور', error);
      });
  }

  initPicker(picker, load, condition, parentField) {


    axios
      .get(getPickerUrl("Options", "?Picker=" + picker), {
        headers: { Authorization: localStorage.getItem('token') },
      })
      .then((response) => {
        if (response.data.type === 2) this.showExecutionResult(response.data);
        else {
          this.setState((p) => ({
            pickers: { ...p.pickers, [picker]: response.data.result },
          }));
          this.setState((p) => ({
            ...p,
            pickers: {
              ...p.pickers,
              [picker]: {
                ...p.pickers[picker],
                dataValueField: makeCamelCase(
                  response.data?.result?.dataValueField
                ),
                dataTextField: makeCamelCase(
                  response.data?.result?.dataTextField
                ),
              },
            },
          }));
          // this.setState((p) => ({
          //   ...p,
          //   pickers: {
          //     ...p.pickers,
          //     [picker]: {
          //       ...p.pickers[picker],
          //       dataTextField: makeCamelCase(response.data?.result?.dataTextField),
          //     },
          //   },
          // }));
          if (load) this.loadPicker(picker, condition, parentField);
          else
            this.setState((p) => ({
              ...p,
              pickers: {
                ...p.pickers,
                [picker]: { ...p.pickers[picker], isLoading: false },
              },
            }));
        }
      })
      .catch((error) => {});
  }

  loadPicker(picker, conditions, parentFieldTemp) {
    const condition = conditions ? conditions : null;
    const parentField = parentFieldTemp ? parentFieldTemp : null;
    axios
      .get(
        getPickerUrl(
          "List",
          "?Picker=" +
            picker +
            "&condition=" +
            condition +
            "&parentField=" +
            parentField
        ),
        { headers: { Authorization: getToken() } }
      )
      .then((response) => {
        if (response.data.type === 2) this.showExecutionResult(response.data);
        else
          this.setState((p) => ({
            ...p,
            pickers: {
              ...p.pickers,
              [picker]: { ...p.pickers[picker], list: response.data.result },
            },
          }));
      })
      .catch((error) => {
        this.showMessage(2, "اشکال در فراخوانی سرور", error);
      });
  }

  getPickerOptions(picker) {
    if (this.state.pickers[picker] && this.state.pickers[picker].list) {
      var result = this.state.pickers[picker].list.map((option, index) => {
        return (
          <option
            key={index + 1}
            value={option[this.state.pickers[picker].dataValueField]}
          >
            {option[this.state.pickers[picker].dataTextField]}
          </option>
        );
      });
      return [
        <option key={0} value={""}>
          {"انتخاب کنید"}
        </option>,
        ...result,
      ];
    }
  }

  getOptionText(picker, value) {
    var result = "";
    this.state.pickers[picker].list.map((option, index) => {
      if (option[this.state.pickers[picker].dataValueField] == parseInt(value))
        result = option[this.state.pickers[picker].dataTextField];
    });
    return result;
  }

  renderAlarm() {
    return (
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    );
  }
}
