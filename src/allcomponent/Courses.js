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

// import React from "react";
// import "./allcss/Courses.css";

// const Courses = ({ img1, heading, description }) => {
//   return (
//     <div className="course">
//       {img1 ? <img src={img1} alt={heading} /> : <p>No image provided</p>}
//       <h3>{heading}</h3>
//       <p>{description}</p>
//     </div>
//   );
// };

// export default Courses;
