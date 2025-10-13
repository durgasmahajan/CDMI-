import React from "react";
import "./allcss/Blog.css";

const Cardd = ({ alldata }) => {
  return (
    <>
      <div className="blog-card">
        <img className="blog-card-image" src={alldata.img} alt="Card visual" />
        <h6 className="blog-card-title">{alldata.title}</h6>
        <p className="blog-card-text">{alldata.text}</p>
        <a href="#" className="blog-btn">
          Read More...
        </a>
      </div>
    </>
  );
};

export default Cardd;
