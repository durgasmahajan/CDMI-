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

// import React, { useState, useEffect } from "react";
// import Courses from "./Courses";

// const Coursesprop = () => {
//   const defaultCourses = [
//     {
//       img: "https://www.cdmi.in/courses@1x/Data-Science_Thumb.webp",
//       heading: "Data Science",
//       description: "Learn data science and AI techniques from scratch.",
//     },
//     {
//       img: "https://www.cdmi.in/courses@1x/_0055_6_Maya_Pro.webp",
//       heading: "Maya Pro",
//       description: "Master 3D modeling and animation using Maya Pro tools.",
//     },
//   ];

//   const [courses, setCourses] = useState(
//     JSON.parse(localStorage.getItem("coursesData")) || defaultCourses
//   );

//   // Sync with localStorage changes
//   useEffect(() => {
//     const handleStorageChange = () => {
//       setCourses(
//         JSON.parse(localStorage.getItem("coursesData")) || defaultCourses
//       );
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   return (
//     <div>
//       <h2>OFFERED COURSES</h2>
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "40px",
//           justifyContent: "center",
//         }}
//       >
//         {courses.map((course, index) => (
//           <Courses
//             key={index}
//             img1={course.img}
//             heading={course.heading}
//             description={course.description}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Coursesprop;
