import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import useHandler from "../picker/useHandler";
import React, {useEffect, useState} from "react";
import {loadPicker} from "../picker/pickerSlice";
import PickerOption from "../picker/PickerOption";
import BootstrapTable from "react-bootstrap-table-next";
import * as solid from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import paginationFactory from "react-bootstrap-table2-paginator";
import {Row, Container, FloatingLabel, Form, Modal, Button, ButtonGroup, InputGroup} from "react-bootstrap";

const AthleteService = ({parentId}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    list,
    item,
    pageNo,
    formRef,
    setItem,
    showList,
    pageSize,
    editMode,
    validated,
    isLoading,
    showModal,
    deleteItem,
    showDetail,
    insertItem,
    updateItem,
    insertModal,
    pageNumbers,
    formIsValid,
    setEditMode,
    setValidated,
    setShowModal,
    setInsertModal,
    handleInputChange,
    handleSelectChange,
  } = useHandler("PersonService", parentId);

  const columns = [
    {
      dataField: "",
      text: "ردیف",

      headerStyle: {textAlign: "center", width: "3%"},
      style: {width: "3%", textAlign: "center"},

      formatter: (cell, row, rowIndex) => {
        return <strong>{rowIndex + 1}</strong>;
      },
    },
    {
      dataField: "locationTitle",
      text: "مجموعه",
      show: true,

      headerStyle: {textAlign: "center", width: "10%"},
      style: {width: "10%", textAlign: "center"},
    },
    {
      dataField: "serviceTitle",
      text: "کلاس",
      show: true,

      headerStyle: {textAlign: "center", width: "10%"},
      style: {width: "10%", textAlign: "center"},
    },
    {
      dataField: "registerDate",
      text: "زمان ثبت نام",
      show: true,

      headerStyle: {textAlign: "center", width: "10%"},
      style: {width: "10%", textAlign: "center"},
    },
    {
      dataField: "cancelationDate",
      text: " زمان ابطال ",
      show: true,

      headerStyle: {textAlign: "center", width: "10%"},
      style: {width: "10%", textAlign: "center"},
    },
    {
      dataField: "id",
      text: "جزییات تراکنش",
      show: true,

      headerStyle: {textAlign: "center"},
      style: {textAlign: "center"},
      formatter: (cell, row) => {
        return (
          <div className="">
            <Button
              style={{marginRight: "10px"}}
              className="mr-2"
              onClick={() => {
                navigate(`../../AthleteServicePrint/${cell}`);
              }}
              variant="outline-info">
              <i>جزییات تراکنش </i>
            </Button>
          </div>
        );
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
              data={list}
              columns={columns}
              pagination={paginationFactory()}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AthleteService;
