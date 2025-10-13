import React from "react";
import {
  FaUserGraduate,
  FaCertificate,
  FaChalkboardTeacher,
  FaBriefcase,
} from "react-icons/fa";

const Aboutbox = () => {
  return (
    <>
      <div className="stats-banner">
        <div className="overlay">
          <div className="stats-container">
            <div className="stat-box">
              <FaUserGraduate className="stat-icon" />
              <h2>18000+</h2>
              <p>HAPPY STUDENTS</p>
            </div>
            <div className="stat-box">
              <FaCertificate className="stat-icon" />
              <h2>10+</h2>
              <p>CERTIFICATION APPROVAL</p>
            </div>
            <div className="stat-box">
              <FaChalkboardTeacher className="stat-icon" />
              <h2>100+</h2>
              <p>Certified Teachers</p>
            </div>
            <div className="stat-box">
              <FaBriefcase className="stat-icon" />
              <h2>12000+</h2>
              <p>Students Placed</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Aboutbox;
