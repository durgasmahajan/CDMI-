import Aboutstudent from "./Aboutstudent";
import { GoArrowRight } from "react-icons/go";
function About() {
  return (
    <>
      <button className="all">
        View All Courses <GoArrowRight />
      </button>

      <div className="top">
        <div>
          <h3 className="about_head_title">Since</h3>

          <div className="about">
            <div className="video_container">
              <iframe
                width="520"
                height="340"
                src="https://www.youtube.com/embed/Vnap7ADkQKA"
                title="Intro video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <h3 className="year">2024</h3>
            </div>

            <div className="vision">
              <h2 className="vision_heading">Vision & Mission</h2>
              <p>
                Creative Design & Multimedia Institute (CDMI) is a reputed
                training institute in Gujarat for Data Science, Machine
                Learning, Blockchain Development, AR/VR Game Development, Full
                Stack Web Development, Web Design, Game Design, Mobile App
                Development, Video Editing & All types of IT Courses with 11
                years of full-fledged, result-oriented training experience.
                Creative Design & Multimedia Institute (CDMI) is a reputed
                training institute in Gujarat for Data Science, Machine
                Learning, Blockchain Development, AR/VR Game Development, Full
                Stack Web Development, Web Design, Game Design, Mobile App
                Development.
              </p>
              <Aboutstudent />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default About;
