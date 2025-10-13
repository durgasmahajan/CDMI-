import React from "react";
const Gallery = (props) => {
  return (
    <div
      className="gallery-card"
      style={{
        width: "100%",
        maxWidth: "400px",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
        backgroundColor: "#fff",
      }}
    >
      <img
        src={props.image1}
        alt="Card visual"
        style={{
          width: "100%",
          height: "250px",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div className="card-body" style={{ padding: "15px" }}>
        <p
          className="card-text"
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: "20px",
            color: "#333",
            textAlign: "center",
          }}
        >
          {props.festive}
        </p>
      </div>
    </div>
  );
};

export default Gallery;
