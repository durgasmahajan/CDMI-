import React, { useState, useEffect } from "react";
import "./allcss/Gallerystudents.css";

const Gallerystudent = () => {
  // Default student review
  const defaultReview = {
    name: "Rao Vishal",
    role: "Frontend Developer - Code Concerte",
    review:
      "I joined CDMI and started the Full Stack course. It’s a great learning experience with timely exams and tech quizzes that help relax the mind and improve learning.",
    photo:
      "https://www.cdmi.in/student_review/Rao_Vishal-Front-end_Developer-1729133048.jpg",
  };

  const [student, setStudent] = useState(defaultReview);

  useEffect(() => {
    const savedReview = JSON.parse(localStorage.getItem("studentReview"));
    if (savedReview) {
      setStudent(savedReview);
    }
  }, []);

  return (
    <div className="gallery">
      <div className="gallery-content">
        <div className="text-section">
          <h1>Our Happy Student Says</h1>
          <p>{student.review}</p>
          <div className="student-info">
            <img
              src={student.photo}
              alt={student.name}
              className="student-photo"
            />
            <div className="student-text">
              <h6>{student.name}</h6>
              <p style={{ color: "orange" }}>{student.role}</p>
            </div>
          </div>
        </div>
        <div className="image-section">
          <img
            src="https://st.depositphotos.com/1001951/5051/i/450/depositphotos_50514143-stock-photo-group-of-multi-ethnic-students.jpg"
            alt="Happy Student"
          />
        </div>
      </div>
    </div>
  );
};

export default Gallerystudent;

// import React from "react";
// import "./allcss/Gallerystudents.css";
// const Gallerystudent = () => {
//   return (
//     <div className="gallery">
//       <div className="gallery-content">
//         <div className="text-section">
//           <h1>Our Happy Student Says</h1>
//           <p>
//             I joined CDMI and started the Full Stack course. It’s a great
//             learning experience with timely exams and tech quizzes that help
//             relax the mind and improve learning.
//           </p>
//           <div className="student-info">
//             <img
//               src="https://www.cdmi.in/student_review/Rao_Vishal-Front-end_Developer-1729133048.jpg"
//               alt="Rao Vishal"
//               className="student-photo"
//             />
//             <div className="student-text">
//               <h6>Rao Vishal</h6>
//               <p style={{ color: "orange" }}>
//                 Frontend Developer - Code Concerte
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="image-section">
//           <img
//             src="https://st.depositphotos.com/1001951/5051/i/450/depositphotos_50514143-stock-photo-group-of-multi-ethnic-students.jpg"
//             alt="Happy Student"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };
// export default Gallerystudent;

// import React, { useState, useEffect } from "react";
// import "./allcss/Gallerystudents.css";

// const Gallerystudent = () => {
//   const defaultReview = {
//     text: "I joined CDMI and started the Full Stack course. It’s a great learning experience.",
//     studentName: "Rao Vishal",
//     role: "Frontend Developer - Code Concerte",
//     photo:
//       "https://www.cdmi.in/student_review/Rao_Vishal-Front-end_Developer-1729133048.jpg",
//     galleryImage:
//       "https://st.depositphotos.com/1001951/5051/i/450/depositphotos_50514143-stock-photo-group-of-multi-ethnic-students.jpg",
//   };

//   let saved = localStorage.getItem("studentReview");
//   saved = saved ? JSON.parse(saved) : defaultReview;

//   const [review, setReview] = useState(saved);

//   // Keep localStorage in sync if review changes
//   useEffect(() => {
//     localStorage.setItem("studentReview", JSON.stringify(review));
//   }, [review]);

//   if (!review) return null;

//   return (
//     <div className="gallery">
//       <div className="gallery-content">
//         <div className="text-section">
//           <h1>Our Happy Student Says</h1>
//           <p>{review.text}</p>
//           <div className="student-info">
//             <img
//               src={review.photo}
//               alt={review.studentName}
//               className="student-photo"
//             />
//             <div className="student-text">
//               <h6>{review.studentName}</h6>
//               <p style={{ color: "orange" }}>{review.role}</p>
//             </div>
//           </div>
//         </div>
//         <div className="image-section">
//           <img src={review.galleryImage} alt="Happy Students" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Gallerystudent;
