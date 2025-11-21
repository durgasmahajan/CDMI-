// import React from "react";
// import "./Homeupdate.css";

// const Coursesupdate = () => {
//   return (
//     <div className="Homeupdate">
//       <h2>Update Slider</h2>

//       <form>
//         <input type="text" placeholder="Enter heading" className="inputField" />
//         <input
//           type="text"
//           placeholder="Enter Description"
//           className="inputField"
//         />

//         <div className="button-row">
//           <button type="submit" className="HomeBtn updateBtn">
//             Update
//           </button>
//           <button type="button" className="HomeBtn editBtn">
//             Edit
//           </button>
//           <button type="button" className="HomeBtn deleteBtn">
//             Delete
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Coursesupdate;

// import React, { useState, useEffect } from "react";
// import "./Homeupdate.css";

// const Coursesupdate = () => {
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

//   const [heading, setHeading] = useState("");
//   const [description, setDescription] = useState("");
//   const [image, setImage] = useState("");

//   useEffect(() => {
//     localStorage.setItem("coursesData", JSON.stringify(courses));
//   }, [courses]);

//   const handleAdd = (e) => {
//     e.preventDefault();
//     if (!heading.trim() || !description.trim() || !image.trim()) {
//       alert("Please fill out all fields!");
//       return;
//     }
//     const newCourse = { img: image, heading, description };
//     setCourses([...courses, newCourse]);
//     setHeading("");
//     setDescription("");
//     setImage("");
//   };

//   const handleEdit = (index) => {
//     const newHeading = prompt("Enter new heading:", courses[index].heading);
//     const newDesc = prompt(
//       "Enter new description:",
//       courses[index].description
//     );
//     const newImg = prompt("Enter new image URL:", courses[index].img);
//     if (newHeading && newDesc && newImg) {
//       const updatedCourses = [...courses];
//       updatedCourses[index] = {
//         img: newImg,
//         heading: newHeading,
//         description: newDesc,
//       };
//       setCourses(updatedCourses);
//     }
//   };

//   const handleDelete = (index) => {
//     if (window.confirm("Delete this course?")) {
//       const updated = courses.filter((_, i) => i !== index);
//       setCourses(updated);
//     }
//   };

//   const handleReset = () => {
//     if (window.confirm("Reset to default courses?")) {
//       setCourses(defaultCourses);
//       localStorage.removeItem("coursesData");
//     }
//   };

//   return (
//     <div className="Homeupdate">
//       <h2>Update Courses</h2>

//       <form onSubmit={handleAdd}>
//         <input
//           type="text"
//           placeholder="Enter course image URL"
//           className="inputField"
//           value={image}
//           onChange={(e) => setImage(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="Enter heading"
//           className="inputField"
//           value={heading}
//           onChange={(e) => setHeading(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="Enter description"
//           className="inputField"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <div className="button-row">
//           <button type="submit" className="HomeBtn updateBtn">
//             Add
//           </button>
//           <button
//             type="button"
//             className="HomeBtn deleteBtn"
//             onClick={handleReset}
//           >
//             Reset
//           </button>
//         </div>
//       </form>

//       <div className="image-preview">
//         {courses.map((course, index) => (
//           <div key={index} className="image-item">
//             <img src={course.img} alt={course.heading} />
//             <h4>{course.heading}</h4>
//             <p>{course.description}</p>
//             <div className="button-row">
//               <button
//                 className="HomeBtn editBtn"
//                 onClick={() => handleEdit(index)}
//               >
//                 Edit
//               </button>
//               <button
//                 className="HomeBtn deleteBtn"
//                 onClick={() => handleDelete(index)}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Coursesupdate;
