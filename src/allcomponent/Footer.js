import React from "react";
import { SlSocialInstagram } from "react-icons/sl";
import { TiSocialTwitter } from "react-icons/ti";
import { SlSocialLinkedin } from "react-icons/sl";
import { FaGooglePlusG } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import "./allcss/Footer.css";
import Footerfeature from "./Footerfeature";
import Footercontact from "./Footercontact";
function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="footer-container">
          <div className="footer-logo">
            <img
              src="https://www.cdmi.in/assets/front/images/creative-logo-white.svg"
              alt="CDMI Logo"
            />
            <p>
              &copy; Best Web Design Institute in Surat. Creative Design and
              Multimedia Institute is a leading computer training institute in
              Gujarat. We offer government-approved computer training courses.
            </p>
            <h4>FOLLOW US ON</h4>
            <div className="social">
              <TiSocialTwitter />
              <SlSocialInstagram />
              <SlSocialLinkedin />
              <FaGooglePlusG />
              <FaYoutube />
              <FaFacebookF />
              <FaWhatsapp />
            </div>
          </div>
          <Footerfeature />
          <Footercontact />
        </div>
      </footer>
      <div className="reserved">
        <p>
          © 2025 All Rights Reserved by Creative Design & Multimedia Institute.
        </p>
      </div>
    </>
  );
}
export default Footer;
