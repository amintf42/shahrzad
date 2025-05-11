import React, {useState} from "react";
import {Accordion, Button, Card, Form, InputGroup} from "react-bootstrap";
import useFilter from "../Hooks/useFilter";
import axios from "axios";
import {useDispatch, useSelector} from "react-redux";
import {getComplexByFilter} from "../APP/Api/services";
import Select from "react-select";

function FilterCard() {
  const dispatch = useDispatch();
  const [state, setState] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  const formData = useSelector((state) => state.formData);
  const {data, filterHandler, assetHandler} = useFilter();
  const search = () => {
    dispatch(getComplexByFilter(data));
  };
  const options = [
    {value: 216, label: "بوفه"},
    {value: 217, label: "پارکینگ"},
  ];
  return (
    <Card dir="rtl" className="card-big">
      <div className="header-section"> اعمال فیلتر مجموعه ها </div>

      <Card.Body>
        <Form>
          <InputGroup className="mb-3">
            <Form.Control type="text" className="form-control text-dark" name="complexTitle" placeholder="جستجوی نام مجموعه....  " style={{borderRadius: "0px"}} onChange={filterHandler} />
          </InputGroup>
        </Form>
        <Accordion defaultActiveKey="0" alwaysOpen>
          <Accordion.Item
            style={{
              marginBottom: "15px",
              boxShadow: "2px 3px 5px #999",
              borderRadius: "5px",
            }}
            eventKey="0">
            <Accordion.Header>منطقه شهرداری</Accordion.Header>
            <Accordion.Body>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>منطقه</Form.Label>
                <Form.Select type="select" placeholder="Enter email" name="region" value={data.region} onChange={filterHandler}>
                  <option value={0}> انتخاب کنید...</option>

                  {state.map((i) => {
                    return <option value={i}> {i}</option>;
                  })}
                </Form.Select>
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item
            eventKey="2"
            style={{
              marginBottom: "15px",
              boxShadow: "2px 3px 5px #999",
              borderRadius: "5px",
            }}>
            <Accordion.Header>جنسیت</Accordion.Header>
            <Accordion.Body>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>جنسیت</Form.Label>
                <Form.Select type="select" placeholder="Enter email" name="complexGender" value={data.gender} onChange={filterHandler}>
                  <option value={0}> انتخاب کنید...</option>

                  <option value={252}> مرد</option>
                  <option value={215}> زن</option>
                  <option value={null}> هردو</option>
                </Form.Select>
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item
            eventKey="3"
            style={{
              marginBottom: "15px",
              boxShadow: "2px 3px 5px #999",
              borderRadius: "5px",
            }}>
            <Accordion.Header>نوع مجموعه</Accordion.Header>
            <Accordion.Body>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>نوع مجموعه</Form.Label>
                <Form.Select type="select" placeholder="Enter email" name="complexType" value={data.type} onChange={filterHandler}>
                  <option value={0}> انتخاب کنید...</option>
                  <option value={274}> آبی</option>
                  <option value={275}> غیر آبی</option>

                  <option value={null}> هردو </option>
                </Form.Select>
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item
            eventKey="6"
            style={{
              marginBottom: "15px",
              boxShadow: "2px 3px 5px #999",
              borderRadius: "5px",
            }}>
            <Accordion.Header>نوع کاربری</Accordion.Header>
            <Accordion.Body>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>نوع کاربری</Form.Label>
                <Form.Select type="select" placeholder="Enter email" name="usage" value={data.usage} onChange={filterHandler}>
                  <option value={0}> انتخاب کنید...</option>
                  <option value={1}> سرپوشیده</option>
                  <option value={2}> روباز</option>

                  <option value={3}> هردو </option>
                </Form.Select>
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item
            eventKey="7"
            style={{
              marginBottom: "15px",
              boxShadow: "2px 3px 5px #999",
              borderRadius: "5px",
            }}>
            <Accordion.Header> امکانات</Accordion.Header>
            <Accordion.Body>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Select
                  isMulti
                  placeholder="انتخاب کنید"
                  onChange={(selectedOptions) => {
                    const data = selectedOptions.map((Item) => {
                      return Item.value;
                    });
                    assetHandler(data);
                    console.log(data);
                  }}
                  options={options}
                />{" "}
                {/* 216بوفه */}
                {/* 217پارکینک */}
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        <Button
          variant="success"
          style={{width: "100%"}}
          onClick={() => {
            search();
          }}>
          {" "}
          جستجو
        </Button>
        {/* <Form>
          <Form.Group>
            <Form.Label>Brand</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter brand"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Price Range</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <Form.Control
                type="number"
                placeholder="Min price"
                style={{ width: '45%' }}
              />
              <span>-</span>
              <Form.Control
                type="number"
                placeholder="Max price"
                style={{ width: '45%' }}
              />
            </div>
          </Form.Group>
          <Form.Group>
            <Form.Label>Brand</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter brand"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Price Range</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <Form.Control
                type="number"
                placeholder="Min price"
                style={{ width: '45%' }}
              />
              <span>-</span>
              <Form.Control
                type="number"
                placeholder="Max price"
                style={{ width: '45%' }}
              />
            </div>
          </Form.Group>
          <Form.Group>
            <Form.Label>Brand</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter brand"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Price Range</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <Form.Control
                type="number"
                placeholder="Min price"
                style={{ width: '45%' }}
              />
              <span>-</span>
              <Form.Control
                type="number"
                placeholder="Max price"
                style={{ width: '45%' }}
              />
            </div>
          </Form.Group>
          <Form.Group>
            <Form.Label>Brand</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter brand"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Price Range</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <Form.Control
                type="number"
                placeholder="Min price"
                style={{ width: '45%' }}
              />
              <span>-</span>
              <Form.Control
                type="number"
                placeholder="Max price"
                style={{ width: '45%' }}
              />
            </div>
          </Form.Group>
          <Button
            variant="primary"
            type="submit"
          >
            Filter
          </Button>
        </Form> */}
      </Card.Body>
    </Card>
  );
}

export default FilterCard;
