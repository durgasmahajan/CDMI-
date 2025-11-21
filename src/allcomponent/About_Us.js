import React, { useState, useEffect } from "react";
import Techprops from "./Techprops";
import "./allcss/Aboutus.css";
import { GoArrowRight } from "react-icons/go";
import Gallerystudent from "./Gallerystudent";
import Blogbootom from "./Blogbootom";
import Aboutbox from "./Aboutbox";

const About_Us = () => {
  const defaultText = `Creative Design & Multimedia Institute(CDMI) is a reputed training institute
  Creative Design & Multimedia Institute(CDMI) is a reputed training institute in Gujarat for Data Science, Machine Learning, Blockchain Development, AR/VR Game Development, Full Stack Web Development, Web Design, Game Design, Mobile App Development, Video Editing & All types of IT Courses with 11 years of full-fledged, result-oriented training experience.Creative Design & Multimedia Institute(CDMI) is a reputed training institute in Gujarat for Data Science, Machine Learning, Blockchain Development, AR/VR Game Development, Full Stack Web Development, Web Design, Game Design, Mobile App Development, Video Editing & All types of IT Courses with 11 years of full-fledged, result-oriented training experience.`;

  const [aboutContent, setAboutContent] = useState(
    localStorage.getItem("aboutText") || defaultText
  );

  // Update content when localStorage changes (optional)
  useEffect(() => {
    const handleStorageChange = () => {
      setAboutContent(localStorage.getItem("aboutText") || defaultText);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <div>
      <div className="blog-container">
        <h1 className="blog-title">About Us</h1>
        <h4 className="blog-breadcrumb">Home / About Us</h4>
      </div>
      <Techprops />
      <div className="about-container">
        <div className="about-text">
          <h2>IT Career in Gujarat, moving towards a better Tomorrow!</h2>
          <p>{aboutContent}</p>
          <button>
            Enroll Now ..! <GoArrowRight />
          </button>
        </div>
        <div className="about-video">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/Vnap7ADkQKA?si=mRZPkSWxf_Tzhcsb"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      <Gallerystudent />
      <Blogbootom />
    </div>
  );
};

export default About_Us;

// import React from "react";
// import Techprops from "./Techprops";
// import "./allcss/Aboutus.css";
// import { GoArrowRight } from "react-icons/go";
// import Gallerystudent from "./Gallerystudent";
// import Blogbootom from "./Blogbootom";
// import Aboutbox from "./Aboutbox";
// const About_Us = () => {
//   return (
//     <div>
//       <div className="blog-container">
//         <h1 className="blog-title">About Us</h1>
//         <h4 className="blog-breadcrumb">Home / About Us</h4>
//       </div>
//       <Techprops />
//       <div className="about-container">
//         <div className="about-text">
//           <h2>IT Career in Gujarat, moving towards the better Tomorrow!</h2>
//           <p>
//             Creative Design & Multimedia Institute(CDMI) is a reputed trainin
//             institute in Gujarat for Data Science, Machine Learning, Blockchai
//             Development, AR/VR Game Development, Full Stack Web Development, W
//             Design, Game Design, Mobile App Development, Video Editing & All
//             types of IT Courses with 11 years of full-fledged,
//             result-orienttraining experience. We stepped in the market in 2014
//             with the goal to help students, working professionals and other
//             intecandidates get that dream job or open that desired freelbusiness
//             in some of the most popular Computer / IT fields. Our aim is to ease
//             the hiring process for businesses and organizations b providing
//             work-ready professionals who can contribute greatly their success.
//             Since then, we have worked hard to achieve this goal and dedicated
//             our time and resources to train students extensively.
//           </p>
//           <button>
//             Enroll Now ..! <GoArrowRight />
//           </button>
//         </div>
//         <div className="about-video">
//           <iframe
//             width="560"
//             height="315"
//             src="https://www.youtube.com/embed/Vnap7ADkQKA?si=mRZPkSWxf_Tzhcsb"
//             title="YouTube video player"
//             frameBorder="0"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//             referrerPolicy="strict-origin-when-cross-origin"
//             allowFullScreen
//           ></iframe>
//         </div>
//       </div>
//       <Aboutbox />
//       <Gallerystudent />
//       <Blogbootom />
//     </div>
//   );
// };

// export default About_Us;
// 2. Setting up State with localStorage
// const [description, setDescription] = useState(
//   localStorage.getItem("aboutDescription") || aboutData.description
// );

// This creates a state variable called description.

// setDescription is a function used to change it later.

// It first checks localStorage (browser memory) for a saved description:

// If found → uses that.

// If not found → uses the default from your JSON file.

// 💡 Think of useState as a “box” that remembers what the user typed, and React automatically refreshes the screen when that box changes.

// 🔁 3. Saving description automatically
// useEffect(() => {
//   localStorage.setItem("aboutDescription", description);
// }, [description]);

// useEffect runs every time the description changes.

// It saves the new value into localStorage under the key "aboutDescription".

// So even if you refresh the browser, the saved description will still be there.

// 💡 Example: If you type new text, React updates the state → useEffect stores it → reload → React reads it back again.

// 🧱 4. Page structure (JSX)

// This is your actual page layout (HTML-like code).

// <div className="blog-container">
//   <h1 className="blog-title">About Us</h1>
//   <h4 className="blog-breadcrumb">Home / About Us</h4>
// </div>

// → This is just your page heading and breadcrumb.

// ⚙️ 5. Editable Description Area
// <textarea
//   value={description}
//   onChange={(e) => setDescription(e.target.value)}
//   style={{
//     width: "100%",
//     height: "150px",
//     padding: "10px",
//     fontSize: "1rem",
//     borderRadius: "5px",
//   }}
// ></textarea>

// The <textarea> shows the current description text.

// value={description} makes it display whatever is in your state.

// onChange updates the state whenever the user types.

// Inline style={{ ... }} gives it basic styling.

// ✅ This is the dynamic part — user can type, React updates state, and localStorage saves it.

// ▶️ 6. Video Section
// <iframe
//   width="560"
//   height="315"
//   src={aboutData.videoUrl}
//   ...
// ></iframe>

// This shows your YouTube video.

// The src comes from your JSON (aboutData.videoUrl).

//full updated

// import React, { useState, useEffect } from "react";
// import aboutData from "../Data/Aboutdata.json";
// import { GoArrowRight } from "react-icons/go";
// import Techprops from "./Techprops";
// import Gallerystudent from "./Gallerystudent";
// import Blogbootom from "./Blogbootom";
// import Aboutbox from "./Aboutbox";
// import "./allcss/Aboutus.css";

// const About_Us = () => {
//   // Load saved values from localStorage or fallback to default JSON
//   const [title, setTitle] = useState(localStorage.getItem("aboutTitle") || aboutData.title);
//   const [description, setDescription] = useState(
//     localStorage.getItem("aboutDescription") || aboutData.description
//   );
//   const [videoUrl, setVideoUrl] = useState(
//     localStorage.getItem("aboutVideoUrl") || aboutData.videoUrl
//   );

//   // Save to localStorage whenever values change
//   useEffect(() => {
//     localStorage.setItem("aboutTitle", title);
//   }, [title]);

//   useEffect(() => {
//     localStorage.setItem("aboutDescription", description);
//   }, [description]);

//   useEffect(() => {
//     localStorage.setItem("aboutVideoUrl", videoUrl);
//   }, [videoUrl]);

//   // Reset everything to default JSON
//   const handleReset = () => {
//     setTitle(aboutData.title);
//     setDescription(aboutData.description);
//     setVideoUrl(aboutData.videoUrl);
//     localStorage.removeItem("aboutTitle");
//     localStorage.removeItem("aboutDescription");
//     localStorage.removeItem("aboutVideoUrl");
//   };

//   return (
//     <div>
//       <div className="blog-container">
//         <h1 className="blog-title">About Us</h1>
//         <h4 className="blog-breadcrumb">Home / About Us</h4>
//       </div>

//       <Techprops />

//       <div className="about-container">
//         <div className="about-text">
//           {/* Editable Title */}
//           <input
//             type="text"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "10px",
//               fontSize: "1.3rem",
//               fontWeight: "600",
//               borderRadius: "5px",
//               marginBottom: "10px",
//             }}
//           />

//           {/* Editable Description */}
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             style={{
//               width: "100%",
//               height: "150px",
//               padding: "10px",
//               fontSize: "1rem",
//               borderRadius: "5px",
//               marginBottom: "10px",
//             }}
//           ></textarea>

//           {/* Editable Video URL */}
//           <input
//             type="text"
//             value={videoUrl}
//             onChange={(e) => setVideoUrl(e.target.value)}
//             placeholder="Enter YouTube video URL"
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "5px",
//               marginBottom: "15px",
//             }}
//           />

//           <button>
//             Enroll Now..! <GoArrowRight />
//           </button>

//           {/* Reset Button */}
//           <button
//             onClick={handleReset}
//             style={{
//               marginLeft: "10px",
//               backgroundColor: "#f44",
//               color: "#fff",
//               border: "none",
//               padding: "8px 12px",
//               borderRadius: "5px",
//               cursor: "pointer",
//             }}
//           >
//             Reset to Default
//           </button>
//         </div>

//         <div className="about-video">
//           <iframe
//             width="560"
//             height="315"
//             src={videoUrl}
//             title="YouTube video player"
//             frameBorder="0"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//             referrerPolicy="strict-origin-when-cross-origin"
//             allowFullScreen
//           ></iframe>
//         </div>
//       </div>

//       <Aboutbox />
//       <Gallerystudent />
//       <Blogbootom />
//     </div>
//   );
// };

// export default About_Us;
