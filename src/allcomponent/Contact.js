// Contact.js
import React from "react";
import "./allcss/Contact.css";

const Contact = ({ chead, cpra, mapSrc }) => {
  return (
    <div className="contact-section">
      <div className="map-container">
        <iframe
          title={chead}
          src={mapSrc}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div className="address-container">
        <h1>{chead}</h1>
        <p>{cpra}</p>
        <p>
          <strong>📞 +91 90333 16003</strong>
        </p>
        <button className="tour-button">Get Virtual Tour</button>
      </div>
    </div>
  );
};

export default Contact;
