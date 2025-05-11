import axios from "axios";
import { useDispatch } from "react-redux";
import useHandler from "../picker/useHandler";
import React, { useEffect, useState } from "react";
import PickerOption from "../picker/PickerOption";
import { loadPicker } from "../picker/pickerSlice";
import BootstrapTable from "react-bootstrap-table-next";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { getUrl, getToken } from "../../../frameworkTicket/utility";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import paginationFactory from "react-bootstrap-table2-paginator";
import {
  Row,
  Container,
  FloatingLabel,
  Form,
  Modal,
  Button,
  ButtonGroup,
  InputGroup,
} from "react-bootstrap";

const ProgramModal = ({ programData }) => {
  const columns = [
    {
      dataField: "",
      text: "ردیف",

      headerStyle: { textAlign: "center", width: "3%" },
      style: { width: "3%", textAlign: "center" },

      formatter: (cell, row, rowIndex) => {
        return <strong>{rowIndex + 1}</strong>;
      },
    },
    {
      dataField: "sessionDate",
      text: "روز",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "startTime",
      text: "ساعت شروع",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "finishTime",
      text: "ساعت پایان",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "isDone",
      text: "برگزار شده",
      show: true,

      headerStyle: { textAlign: "center", width: "10%" },
      style: { width: "10%", textAlign: "center" },
      formatter: (cell, row, rowIndex) => {
        if (cell) {
          return <input type="checkbox" checked={true} readOnly={true} />;
        } else {
          return <input type="checkbox" checked={false} readOnly={true} />;
        }
      },
    },
  ];

  return (
    <>
      <div className=" row clearfix">
        <div className="col-lg-12 col-md-6">
          <div className="table">
            <BootstrapTable
              striped
              bordered
              hover
              classes="table table-custom table-hover"
              keyField="id"
              data={programData}
              columns={columns}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProgramModal;
