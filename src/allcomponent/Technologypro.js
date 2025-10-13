import React from "react";
import Technology from "./Technology";

const Technologypro = () => {
  return (
    <>
      <h1>Why Choose creative</h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "80px",
          justifyContent: "center",
        }}
      >
        <Technology
          head="Latest Curriculumm"
          pra="We Provides latest curriculum for all courses which designed in such a way that Students will get full knowledge within a short time."
          icon={<LiaChalkboardTeacherSolid />}
          bgcolor="red"
        />

        <Technology
          head="Industry experts as Trainers"
          pra="Our trainers have 5+ years of industry experience coupled with extensive research and analysis."
          icon={<GrCloudComputer />}
          bgcolor="yellow"
        />

        <Technology
          head="Latest technology"
          pra="We strive to let you have a solid foundational knowledge of technologies shaping the IT World today."
          icon={<FaComputer />}
          bgcolor="skyblue"
        />

        <Technology
          head="Interview Assistance"
          pra="At the end of each training,our training instructor will go through the possible technical questions you may be asked."
          icon={<DiApple />}
          bgcolor="pink"
        />

        <Technology
          head="Free Upgradation"
          pra="We will be provided free upgradation for any newer version of the course you have."
          icon={<GiArmorUpgrade />}
          bgcolor="orange"
        />

        <Technology
          head="Lifetime Support"
          pra="We will provide you lifetime support on all the courses you learned from us."
          icon={<FaHandsHoldingCircle />}
        />
      </div>
    </>
  );
};

export default Technologypro;
