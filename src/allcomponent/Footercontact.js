import React from "react";
import { FaBuildingColumns } from "react-icons/fa6";

const Footercontact = () => {
  return (
    <>
      <div className="footer-contact">
        <h3>Contact Us</h3>
        <h4>Head Office - Yogichowk</h4>
        <p>
          401-404, 4th Floor, City Center Complex, Nr. Yogichowk, Varachha,
          Surat.
        </p>
        <p>Mo: +91 90333 16003</p>

        <h3>Other Branches</h3>
        <p>
          <FaBuildingColumns /> Katargam
        </p>
        <p>
          <FaBuildingColumns /> Mota Varachha
        </p>
        <p>
          <FaBuildingColumns /> Adajan
        </p>
        <p>
          <FaBuildingColumns /> Navsari
        </p>
        <p>
          <FaBuildingColumns /> Dindoli
        </p>
        <p>
          <FaBuildingColumns /> Sarthana
        </p>
        <p>
          <FaBuildingColumns /> Ahmedabad
        </p>
      </div>
    </>
  );
};

export default Footercontact;
