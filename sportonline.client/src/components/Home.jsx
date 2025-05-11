import CardContainer from "./CardContainer";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { apiCall } from "../APP/Api/services";

const Home = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(apiCall());
    }, []);
  return (
    <>
      <CardContainer />
    </>
  );
};

export default Home;
