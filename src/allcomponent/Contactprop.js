import React from "react";
import Contact from "./Contact";
import ContactForm from "./Contactform";
import branchData from "./Branchdata";
import "./allcss/Blogtop.css";

const Contactprop = () => {
  return (
    <main>
      <div className="blog-container">
        <h1 className="blog-title">Get in Touch</h1>
        <h4 className="blog-breadcrumb">Home / Get in Touch</h4>
      </div>

      {branchData.map((branch, index) => (
        <Contact
          key={index}
          chead={branch.chead}
          cpra={branch.cpra}
          mapSrc={branch.mapSrc}
        />
      ))}

      <ContactForm />
    </main>
  );
};

export default Contactprop;
