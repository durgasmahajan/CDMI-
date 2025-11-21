import React, { useState } from "react";
import "./Homeupdate.css";

const AboutText = () => {
  const defaultText = `Creative Design & Multimedia Institute(CDMI) is a reputed training institute in Gujarat for Data Science, Machine Learning, Blockchain Development, AR/VR Game Development, Full Stack Web Development, Web Design, Game Design, Mobile App Development, Video Editing & All types of IT Courses with 11 years of full-fledged, result-oriented training experience.`;

  // Initialize textarea with saved text or default
  const [aboutText, setAboutText] = useState(
    localStorage.getItem("aboutText") || defaultText
  );

  const handleChange = (e) => {
    setAboutText(e.target.value);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (aboutText.trim() === "") {
      alert("Please enter some text before updating!");
      return;
    }
    localStorage.setItem("aboutText", aboutText);
    alert("About Us updated successfully!");
  };

  const handleEdit = () => {
    const savedText = localStorage.getItem("aboutText") || defaultText;
    setAboutText(savedText);
  };

  const handleReset = () => {
    localStorage.removeItem("aboutText"); // remove saved text
    setAboutText(defaultText); // reset textarea to default
    alert("About Us has been reset to default.");
  };

  return (
    <div className="Homeupdate">
      <h2>Update About Us</h2>
      <form onSubmit={handleUpdate}>
        <textarea
          placeholder="Enter About Us"
          className="inputField"
          rows="8"
          value={aboutText}
          onChange={handleChange}
        />

        <div className="button-row">
          <button type="submit" className="HomeBtn updateBtn">
            Update
          </button>
          <button
            type="button"
            className="HomeBtn editBtn"
            onClick={handleEdit}
          >
            Edit
          </button>
          <button
            type="button"
            className="HomeBtn deleteBtn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutText;

// import React, { useState } from "react";
// import "./Homeupdate.css";

// const AboutText = () => {
//   const defaultText = `Creative Design & Multimedia Institute(CDMI) is a reputed training institute in Gujarat for Data Science, Machine Learning, Blockchain Development, AR/VR Game Development, Full Stack Web Development, Web Design, Game Design, Mobile App Development, Video Editing & All types of IT Courses with 11 years of full-fledged, result-oriented training experience.`;

//   const [aboutText, setAboutText] = useState("");

//   // Update textarea as user types
//   const handleChange = (e) => {
//     setAboutText(e.target.value);
//   };

//   // Save new About Us to localStorage
//   const handleUpdate = (e) => {
//     e.preventDefault();
//     if (aboutText.trim() === "") {
//       alert("Please enter some text before updating!");
//       return;
//     }
//     localStorage.setItem("aboutText", aboutText);
//     setAboutText("");
//     alert("About Us updated successfully!");
//   };

//   // Load current About Us text into textarea for editing
//   const handleEdit = () => {
//     const savedText = localStorage.getItem("aboutText") || defaultText;
//     setAboutText(savedText);
//   };

//   // Reset About Us text to default and clear textarea
//   const handleReset = () => {
//     localStorage.removeItem("aboutText"); // remove saved text
//     setAboutText(""); // keep textarea empty
//     alert("About Us has been reset to default.");
//   };

//   return (
//     <div className="Homeupdate">
//       <h2>Update About Us</h2>
//       <form onSubmit={handleUpdate}>
//         <textarea
//           placeholder="Enter About Us"
//           className="inputField"
//           rows="8"
//           value={aboutText}
//           onChange={handleChange}
//         />

//         <div className="button-row">
//           <button type="submit" className="HomeBtn updateBtn">
//             Update
//           </button>
//           <button
//             type="button"
//             className="HomeBtn editBtn"
//             onClick={handleEdit}
//           >
//             Edit
//           </button>
//           <button
//             type="button"
//             className="HomeBtn deleteBtn"
//             onClick={handleReset}
//           >
//             Reset
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AboutText;

// import React from "react";
// import "./Homeupdate.css";

// const AboutText = () => {
//   return (
//     <div className="Homeupdate">
//       <h2>Update About Us</h2>

//       <form>
//         <textarea
//           placeholder="Enter About Us"
//           className="inputField"
//           rows="5"
//         />

//         <div className="button-row">
//           <button type="submit" className="HomeBtn updateBtn">
//             Update
//           </button>
//           <button type="button" className="HomeBtn editBtn">
//             Edit
//           </button>
//           <button type="button" className="HomeBtn deleteBtn">
//             Delete
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AboutText;
