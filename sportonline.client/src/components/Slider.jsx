import React, { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
const MainSlider = () => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };
  const carouselStyle = {
    borderRadius: "20px",

    overflow: "hidden",
    width: "100%",
    height: "100vh",
  };
  return (
    <Carousel
      activeIndex={index}
      onSelect={handleSelect}
      className=" w-100 mx-auto "
      style={carouselStyle}
    >
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={require("../assets/images/kazemi.jpg")}
          style={{ objectFit: "cover" }}
          alt="Third slide"
        />

        <Carousel.Caption>
          <h1>مجموعه ورزشی بنی هاشم</h1>
          <p>مجموعه ورزشی بنی هاشم</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={require("../assets/images/banihashem.JPG")}
          style={{ objectFit: "cover" }}
          alt="Third slide"
        />

        <Carousel.Caption>
          <h1>مجموعه ورزشی بنی هاشم</h1>
          <p>مجموعه ورزشی بنی هاشم</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default MainSlider;
