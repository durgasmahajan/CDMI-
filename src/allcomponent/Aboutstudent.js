import React from "react";
import { GoArrowRight } from "react-icons/go";
import "./allcss/About.css";

const Aboutstudent = () => {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        <button className="allbtn">
          Development <GoArrowRight />
        </button>
        <button className="allbtn">
          Design <GoArrowRight />
        </button>
      </div>
      <div className="box">
        <div className="box1">
          <h1>18000+</h1>
          <p>HAPPY STUDENTS</p>
        </div>
        <div className="box1">
          <h1>10+</h1>
          <p>CERTIFICATION APPROVAL</p>
        </div>
        <div className="box1">
          <h1>12000+</h1>
          <p>STUDENTS PLACED</p>
        </div>
      </div>
    </>
  );
};

export default Aboutstudent;
