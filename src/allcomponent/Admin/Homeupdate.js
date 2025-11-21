import React, { useState, useEffect } from "react";
import "./Homeupdate.css";

const Homeupdate = () => {
  const [imageURL, setImageURL] = useState("");
  const [sliderImages, setSliderImages] = useState([]);

  // Load saved images from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("sliderImages"));
    if (saved) setSliderImages(saved);
  }, []);

  // Add / update new image
  const handleUpdate = (e) => {
    e.preventDefault();
    if (!imageURL.trim()) {
      alert("Please enter an image URL.");
      return;
    }

    const updated = [...sliderImages, { src: imageURL, alt: "Slider Image" }];
    setSliderImages(updated);
    localStorage.setItem("sliderImages", JSON.stringify(updated));
    setImageURL("");
    alert("Image added successfully! Go to Main page to view the slider.");
  };

  // Reset all images
  const handleReset = () => {
    localStorage.removeItem("sliderImages");
    setSliderImages([]);
    alert("All slider images have been reset.");
  };

  return (
    <div className="Homeupdate">
      <h2>Update Slider Images</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Enter image URL"
          className="inputField"
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
        />

        <div className="button-row">
          <button type="submit" className="HomeBtn updateBtn">
            Update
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

export default Homeupdate;

// import React from "react";
// import "./Homeupdate.css";

// const Homeupdate = () => {
//   return (
//     <div className="Homeupdate">
//       <h2>Update Slider</h2>

//       <form>
//         <input
//           type="text"
//           placeholder="Enter image URL"
//           className="inputField"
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
// export default Homeupdate;
