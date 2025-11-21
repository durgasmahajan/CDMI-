import React, { useState } from "react";
import "./Homeupdate.css";

const Student_Review = () => {
  const defaultReview = {
    name: "Rao Vishal",
    role: "Frontend Developer - Code Concerte",
    review:
      "I joined CDMI and started the Full Stack course. It’s a great learning experience with timely exams and tech quizzes that help relax the mind and improve learning.",
    photo:
      "https://www.cdmi.in/student_review/Rao_Vishal-Front-end_Developer-1729133048.jpg",
  };

  const [review, setReview] = useState({ review: "", name: "", photo: "" });

  // Handle textarea and input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setReview({ ...review, [name]: value });
  };

  // Update localStorage
  const handleUpdate = (e) => {
    e.preventDefault();
    if (!review.review || !review.name || !review.photo) {
      alert("Please enter review, name, and image URL.");
      return;
    }

    const savedReview = { ...defaultReview, ...review };
    localStorage.setItem("studentReview", JSON.stringify(savedReview));
    setReview({ review: "", name: "", photo: "" }); // clear fields
    alert("Student review updated successfully!");
  };

  // Load saved review into input fields
  const handleEdit = () => {
    const savedReview =
      JSON.parse(localStorage.getItem("studentReview")) || defaultReview;
    setReview({
      review: savedReview.review,
      name: savedReview.name,
      photo: savedReview.photo,
    });
  };

  // Reset/delete review
  const handleReset = () => {
    localStorage.removeItem("studentReview");
    setReview({ review: "", name: "", photo: "" });
    alert("Student review has been reset to default.");
  };

  return (
    <div className="Homeupdate">
      <h2>Update Student Review</h2>
      <form onSubmit={handleUpdate}>
        <textarea
          placeholder="Enter Student Review"
          className="inputField"
          rows="5"
          name="review"
          value={review.review}
          onChange={handleChange}
        />
        <input
          type="text"
          placeholder="Enter Student Name"
          className="inputField"
          name="name"
          value={review.name}
          onChange={handleChange}
        />
        <input
          type="text"
          placeholder="Enter Image URL"
          className="inputField"
          name="photo"
          value={review.photo}
          onChange={handleChange}
        />

        {review.photo && (
          <div className="imagePreview">
            <img
              src={review.photo}
              alt="Preview"
              style={{ width: "150px", marginTop: "10px" }}
            />
          </div>
        )}

        <div className="button-row">
          <button type="submit" className="HomeBtn updateBtn">
            Update
          </button>
          <button
            type="button"
            className="HomeBtn editBtn"
            onClick={handleEdit}
          >
            Edit
          </button>
          <button
            type="button"
            className="HomeBtn deleteBtn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default Student_Review;

// import React, { useState } from "react";
// import "./Homeupdate.css";

// const Student_Review = () => {
//   const defaultReview = {
//     name: "Rao Vishal",
//     role: "Frontend Developer - Code Concerte",
//     review:
//       "I joined CDMI and started the Full Stack course. It’s a great learning experience with timely exams and tech quizzes that help relax the mind and improve learning.",
//     photo:
//       "https://www.cdmi.in/student_review/Rao_Vishal-Front-end_Developer-1729133048.jpg",
//   };

//   const [review, setReview] = useState({ review: "", name: "" });

//   // Handle textarea and name input
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setReview({ ...review, [name]: value });
//   };

//   // Update localStorage
//   const handleUpdate = (e) => {
//     e.preventDefault();
//     if (!review.review || !review.name) {
//       alert("Please enter both review and student name.");
//       return;
//     }
//     const savedReview = { ...defaultReview, ...review };
//     localStorage.setItem("studentReview", JSON.stringify(savedReview));
//     setReview({ review: "", name: "" }); // clear fields
//     alert("Student review updated successfully!");
//   };

//   // Load saved review into input fields
//   const handleEdit = () => {
//     const savedReview =
//       JSON.parse(localStorage.getItem("studentReview")) || defaultReview;
//     setReview({ review: savedReview.review, name: savedReview.name });
//   };

//   // Reset/delete review
//   const handleReset = () => {
//     localStorage.removeItem("studentReview");
//     setReview({ review: "", name: "" });
//     alert("Student review has been reset to default.");
//   };

//   return (
//     <div className="Homeupdate">
//       <h2>Update Student Review</h2>
//       <form onSubmit={handleUpdate}>
//         <textarea
//           placeholder="Enter Student Review"
//           className="inputField"
//           rows="5"
//           name="review"
//           value={review.review}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           placeholder="Enter Student Name"
//           className="inputField"
//           name="name"
//           value={review.name}
//           onChange={handleChange}
//         />

//         <div className="button-row">
//           <button type="submit" className="HomeBtn updateBtn">
//             Update
//           </button>
//           <button
//             type="button"
//             className="HomeBtn editBtn"
//             onClick={handleEdit}
//           >
//             Edit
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
//     </div>
//   );
// };

// export default Student_Review;
// // import React from "react";
// // import "./Homeupdate.css";

// // const Student_Review = () => {
// //   return (
// //     <div className="Homeupdate">
// //       <h2>Update Student Review</h2>

// //       <form>
// //         <textarea
// //           placeholder="Enter Student Review"
// //           className="inputField"
// //           rows="5"
// //         />

// //         <input
// //           type="text"
// //           placeholder="Enter Student Name"
// //           className="inputField"
// //         />

// //         <div className="button-row">
// //           <button type="submit" className="HomeBtn updateBtn">
// //             Update
// //           </button>
// //           <button type="button" className="HomeBtn editBtn">
// //             Edit
// //           </button>
// //           <button type="button" className="HomeBtn deleteBtn">
// //             Delete
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Student_Review;
