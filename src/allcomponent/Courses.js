import React from "react";
import "./allcss/Courses.css";

const Courses = (props) => {
  return (
    <div className="course">
      {props.img1 ? (
        <img src={props.img1} alt="Course Thumbnail" />
      ) : (
        <p>No image provided</p>
      )}
    </div>
  );
};

export default Courses;
