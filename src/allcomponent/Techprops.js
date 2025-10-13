import React from "react";
import Technology from "./Technology";
import techList from "./TechList";

const Techprops = () => {
  return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <h1>Why Choose Creative</h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "80px",
          justifyContent: "center",
          marginTop: "40px",
        }}
      >
        {techList.map((item, index) => (
          <Technology
            key={index}
            head={item.head}
            pra={item.pra}
            icon={item.icon}
            bgcolor={item.bgcolor}
          />
        ))}
      </div>
    </div>
  );
};

export default Techprops;
