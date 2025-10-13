import React from "react";
import Techprops from "./Techprops";
import "./allcss/Aboutus.css";
import { GoArrowRight } from "react-icons/go";
import Gallerystudent from "./Gallerystudent";
import Blogbootom from "./Blogbootom";
import Aboutbox from "./Aboutbox";
const About_Us = () => {
  return (
    <div>
      <div className="blog-container">
        <h1 className="blog-title">About Us</h1>
        <h4 className="blog-breadcrumb">Home / About Us</h4>
      </div>
      <Techprops />
      <div className="about-container">
        <div className="about-text">
          <h2>IT Career in Gujarat, moving towards the better Tomorrow!</h2>
          <p>
            Creative Design & Multimedia Institute(CDMI) is a reputed trainin
            institute in Gujarat for Data Science, Machine Learning, Blockchai
            Development, AR/VR Game Development, Full Stack Web Development, W
            Design, Game Design, Mobile App Development, Video Editing & All
            types of IT Courses with 11 years of full-fledged,
            result-orienttraining experience. We stepped in the market in 2014
            with the goal to help students, working professionals and other
            intecandidates get that dream job or open that desired freelbusiness
            in some of the most popular Computer / IT fields. Our aim is to ease
            the hiring process for businesses and organizations b providing
            work-ready professionals who can contribute greatly their success.
            Since then, we have worked hard to achieve this goal and dedicated
            our time and resources to train students extensively.
          </p>
          <button>
            Enroll Now ..! <GoArrowRight />
          </button>
        </div>
        <div className="about-video">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/Vnap7ADkQKA?si=mRZPkSWxf_Tzhcsb"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      <Aboutbox />
      <Gallerystudent />
      <Blogbootom />
    </div>
  );
};

export default About_Us;
