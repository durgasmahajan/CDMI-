import React from "react";
import "./allcss/Top.css";
import { FaFacebookF, FaGooglePlusG, FaWhatsapp } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { CiYoutube, CiLinkedin } from "react-icons/ci";
import { MdForwardToInbox } from "react-icons/md";
import { TiStarburstOutline } from "react-icons/ti";

export default function Top() {
  return (
    <div className="top-bar container-fluid">
      <p className="hide-on-mobile">
        <MdForwardToInbox className="icon1" />
        info@cdmi.in
      </p>
      <p className="hide-on-mobile">
        <TiStarburstOutline className="icon2" />
        Verify Certificate
      </p>
      <p className="icon3">HAVE ANY QUESTION? +91 90333 16003</p>

      <select className="sel">
        <option>Select City: Surat</option>
        <option>Navsari</option>
        <option>Ahmedabad</option>
      </select>

      <div className="social">
        <FaFacebookF className="icon" />
        <IoLogoInstagram className="icon" />
        <FaGooglePlusG className="icon" />
        <CiYoutube className="icon" />
        <CiLinkedin className="icon" />
        <FaWhatsapp className="icon" />
      </div>
    </div>
  );
}
