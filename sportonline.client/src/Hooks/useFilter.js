import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateFormData } from "../APP/slice/formDataSlice";
import axios from "axios";

function useFilter() {
  const dispatch = useDispatch();
  const [data, setData] = useState({
    complexTitle: "",
    complexGender: 0,
    region: 0,
    complexType: 0,
    assetType: [],
    usage: 0,
  });
  const filterHandler = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };
  const assetHandler = (value) => {
    setData({
      ...data,
      assetType: value,
    });
  };
  //   dispatch(updateFormData(data));
  console.log(data);
  useEffect(() => {
    dispatch(updateFormData(data));
  }, [data, dispatch]);

  return { data, filterHandler, assetHandler };
}

export default useFilter;
