import axios from "axios";
import {getUrl} from "../picker/utils";
import {useNavigate} from "react-router-dom";
import {showMessage} from "../service/utilitys";
import {loadPicker} from "../picker/pickerSlice";
import PickerOption from "../picker/PickerOption";
import {useDispatch, useSelector} from "react-redux";
import React, {useEffect, useState, useRef} from "react";
import "../../../../src/assets/css/OpenDatedTicketSale.css";
import {Row, Col, Form, Button, Modal, Card} from "react-bootstrap";

const PlaceList = () => {
  const ref = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [validated, setValidated] = useState(false);

  const [pageTitle, setPageTitle] = useState({
    userId: 0,
    fullname: "",
    locationName: "",
  });
  const [placeInfo, setPlaceInfo] = useState([]);

  useEffect(() => {
    getpageTitle();
    getPlaceList();
  }, []);

  const formIsValid = () => {
    var form = ref?.current;
    if (form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };

  const getpageTitle = async () => {
    try {
      axios.get(getUrl("OpenDatedTicketSale/GetPlaceListPageTitle")).then((res) => {
        const data = {
          userId: res.data.result.userId,
          fullname: res.data.result.fullname,
          locationName: res.data.result.locationName,
        };
        setPageTitle({...pageTitle, ...data});
      });
    } catch (error) {}
  };

  const getPlaceList = async () => {
    try {
      axios.get(getUrl("OpenDatedTicketSale/GetPlaceList")).then((res) => {
        setPlaceInfo(res.data.result);
      });
    } catch (error) {}
  };

  return (
    <div className="container-fluid">
      <div className="block-header">
        <div className="row clearfix">
          <div className="card planned_task">
            <div className="header">
              <div className="row align-items-center">
                <div className="d-flex flex-column flex-md-row align-items-center w-100">
                  <h1 className="col mx-4">
                    <span>{"فروش بلیط بدون سانس > "} </span>
                    <strong style={{color: "#17c2d7"}}>{pageTitle?.locationName}</strong>
                  </h1>
                  <div
                    className="col col-md-auto mx-5 mt-2 mt-md-0 user-info"
                    disabled
                    style={{
                      backgroundColor: "#17a2b8",
                      padding: "5px 10px",
                      borderColor: "#17a2b8",
                      display: "inline-block",
                      border: "1px solid #17a2b8",
                      color: "white",
                      borderRadius: "3px",
                      textAlign: "center",
                      cursor: "default",
                    }}>
                    {pageTitle?.fullname}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-12">
        <div className="body ">
          <div className="grid-container ">
            {placeInfo && placeInfo.length > 0 ? (
              placeInfo.map((place) => (
                <div key={place.id} className="grid-item">
                  <Card className="h-100 card-hover">
                    <div className="overlay">
                      <Button
                        variant="primary"
                        className="ticket-button"
                        onClick={() => {
                          navigate(`/OpenDatedTicketSale/${place.id}`);
                        }}>
                        فروش بلیط
                      </Button>
                    </div>
                    <Card.Img style={{width: "100%", objectFit: "cover"}} variant="top" src={place.imageUrl ? place.imageUrl : require("../../Shared/place.jpg")} alt={place.title} />
                    <Card.Body className="d-flex flex-column text-center ">
                      <Card.Title style={{fontWeight: "bold", color: "black"}}>{place.title}</Card.Title>
                      <Card.Text className="flex-grow-1 py-3">
                        <p>{place.englishTitle}</p>
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </div>
              ))
            ) : (
              <p>هیچ مکانی یافت نشد.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceList;
