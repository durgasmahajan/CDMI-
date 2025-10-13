import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { GiArmorUpgrade } from "react-icons/gi";
import { GrCloudComputer } from "react-icons/gr";
import { FaComputer, FaHandsHoldingCircle } from "react-icons/fa6";
import { DiApple } from "react-icons/di";

const techList = [
  {
    head: "Latest Curriculumm",
    pra: "We Provide the latest curriculum for all courses We provide free upgradation for newer course versions...",
    icon: <LiaChalkboardTeacherSolid />,
    bgcolor: "red",
  },
  {
    head: "Industry experts as Trainers",
    pra: "Our trainers have 5+ years of industry experience We provide free upgradation for newer course versions...",
    icon: <GrCloudComputer />,
    bgcolor: "yellow",
  },
  {
    head: "Latest technology",
    pra: "We strive to let you have a solid foundational knowledge We provide free upgradation for newer course versions...",
    icon: <FaComputer />,
    bgcolor: "skyblue",
  },
  {
    head: "Interview Assistance",
    pra: "At the end of each training, our instructor will guide We provide free upgradation for newer course versions...",
    icon: <DiApple />,
    bgcolor: "pink",
  },
  {
    head: "Free Upgradation",
    pra: "We provide free upgradation for newer course versions We provide free upgradation for newer course versions...",
    icon: <GiArmorUpgrade />,
    bgcolor: "orange",
  },
  {
    head: "Lifetime Support",
    pra: "We will provide lifetime support on all courses learned We provide free upgradation for newer course versions...",
    icon: <FaHandsHoldingCircle />,
    bgcolor: "purple",
  },
];

export default techList;
