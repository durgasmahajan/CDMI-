import React from "react";
import "./allcss/Gallerystudents.css";
const Gallerystudent = () => {
  return (
    <div className="gallery">
      <div className="gallery-content">
        <div className="text-section">
          <h1>Our Happy Student Says</h1>
          <p>
            I joined CDMI and started the Full Stack course. It’s a great
            learning experience with timely exams and tech quizzes that help
            relax the mind and improve learning.
          </p>
          <div className="student-info">
            <img
              src="https://www.cdmi.in/student_review/Rao_Vishal-Front-end_Developer-1729133048.jpg"
              alt="Rao Vishal"
              className="student-photo"
            />
            <div className="student-text">
              <h6>Rao Vishal</h6>
              <p style={{ color: "orange" }}>
                Frontend Developer - Code Concerte
              </p>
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
