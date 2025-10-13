import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { GiArmorUpgrade } from "react-icons/gi";
import { GrCloudComputer } from "react-icons/gr";
import { FaComputer } from "react-icons/fa6";
import { DiApple } from "react-icons/di";
import { FaHandsHoldingCircle } from "react-icons/fa6";
import Top from "./Top";
import Nav from "./Nav";
import Main from "./Main";
import Courses from "./Courses";
import About from "./About";
import Technology from "./Technology";
import Footer from "./Footer";

function All() {
  return (
    <div>
      <Top />
      <Nav />

      <Main />
      <p>CREATIVE COURSE</p>
      <h2>OFFERED COURSES</h2>
      <Courses />

      <About />
      <Technology />
      <Footer />
    </div>
  );
}

export default All;
