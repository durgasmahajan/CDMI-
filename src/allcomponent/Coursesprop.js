import React from "react";
import Courses from "./Courses";

const Coursesprop = () => {
  return (
    <div>
      <h2>OFFERED COURSES</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          justifyContent: "center",
        }}
      >
        <Courses img1="https://www.cdmi.in/courses@1x/Data-Science_Thumb.webp" />
        <Courses img1="https://www.cdmi.in/courses@1x/_0055_6_Maya_Pro.webp" />
        <Courses img1="https://www.cdmi.in/courses@1x/_0013_php-training-institute.webp" />
        <Courses img1="https://www.cdmi.in/courses@1x/_0052_9_Interior_Exterior_Design.webp" />
        <Courses img1="https://www.cdmi.in/courses@1x/_0050_11_Lumion.webp" />
        <Courses img1="https://www.cdmi.in/courses@1x/_0015_personality-development-training-institute.webp" />
      </div>
    </div>
  );
};

export default Coursesprop;
