import React, { useState } from "react";
import AboutText from "./AboutText";
import Homeupdate from "./Homeupdate";
import Student_Review from "./Student_Review";
import "./Admin.css";
// import Coursesupdate from "./Coursesupdate";
import Footerupdate from "./Footerupdate";

const Admin = () => {
  const [activeComponent, setActiveComponent] = useState("");

  return (
    <div className="admin-container">
      <div className="admin-buttons">
        <button
          className="Adminbtn"
          onClick={() => setActiveComponent("AboutText")}
        >
          About_Us
        </button>
        <button
          className="Adminbtn"
          onClick={() => setActiveComponent("HomePage")}
        >
          Home Page
        </button>
        <button
          className="Adminbtn"
          onClick={() => setActiveComponent("StudentReview")}
        >
          Student Review
        </button>
        {/* <button
          className="Adminbtn"
          onClick={() => setActiveComponent("Courses")}
        >
          Coursesupdate
        </button> */}
        <button
          className="Adminbtn"
          onClick={() => setActiveComponent("Footer")}
        >
          Footer Update
        </button>
      </div>

      <div className="admin-content">
        {activeComponent === "AboutText" && <AboutText />}
        {activeComponent === "HomePage" && <Homeupdate />}
        {activeComponent === "StudentReview" && <Student_Review />}
        {/* {activeComponent === "Courses" && <Coursesupdate />} */}
        {activeComponent === "Footer" && <Footerupdate />}
      </div>
    </div>
  );
};

export default Admin;
