import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./allcss/Main.css";
import About from "./About";
import Techprops from "./Techprops";
import Coursesprop from "./Coursesprop";

const defaultImages = [
  { src: "https://www.cdmi.in/sliders/NSDC1.jpg", alt: "NSDC" },
  {
    src: "https://www.cdmi.in/sliders/Ethical-Haking.webp",
    alt: "Ethical Hacking",
  },
  { src: "https://www.cdmi.in/sliders/2.webp", alt: "Classroom Training" },
  { src: "https://www.cdmi.in/sliders/5.webp", alt: "Digital Learning" },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 700,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  fade: true,
  arrows: false,
};

function Main() {
  const [sliderImages, setSliderImages] = useState(defaultImages);

  // Load saved images from localStorage if available
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("sliderImages"));
    if (saved && saved.length > 0) {
      setSliderImages(saved);
    } else {
      setSliderImages(defaultImages);
    }
  }, []);

  return (
    <div>
      {/* ✅ React Slick Slider */}
      <Slider {...sliderSettings}>
        {sliderImages.map((img, index) => (
          <div key={index}>
            <img
              src={img.src}
              alt={img.alt}
              className="img"
              // style={{
              //   width: "100%",
              //   height: "80vh",
              //   objectFit: "cover",
              // }}
            />
          </div>
        ))}
      </Slider>

      {/* Other components */}
      <Coursesprop />
      <About />
      <Techprops />
    </div>
  );
}

export default Main;

// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import "./allcss/Main.css";
// import About from "./About";
// import Techprops from "./Techprops";
// import Coursesprop from "./Coursesprop";
// const sliderImages = [
//   { src: "https://www.cdmi.in/sliders/NSDC1.jpg", alt: "NSDC" },
//   {
//     src: "https://www.cdmi.in/sliders/Ethical-Haking.webp",
//     alt: "Ethical Hacking",
//   },
//   { src: "https://www.cdmi.in/sliders/2.webp", alt: "Classroom Training" },
//   { src: "https://www.cdmi.in/sliders/5.webp", alt: "Digital Learning" },
// ];
// const sliderSettings = {
//   dots: true,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   autoplay: true,
//   autoplaySpeed: 2000,
//   lazyLoad: "ondemand",
//   responsive: [
//     { breakpoint: 1024, settings: { slidesToShow: 1 } },
//     { breakpoint: 768, settings: { slidesToShow: 1 } },
//     { breakpoint: 480, settings: { slidesToShow: 1 } },
//   ],
// };
// function Main() {
//   return (
//     <div>
//       <Slider {...sliderSettings}>
//         {sliderImages.map((img, index) => (
//           <div key={index}>
//             <img src={img.src} alt={img.alt} className="img" />
//           </div>
//         ))}
//       </Slider>

//       <Coursesprop />
//       <About />
//       <Techprops />
//     </div>
//   );
// }
// export default Main;

// import React, { useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Admin from "./Admin/Admin";

// const sliderSettings = {
//   dots: true,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   autoplay: true,
//   autoplaySpeed: 2000,
// };

// function Main() {
//   const [sliderImages, setSliderImages] = useState([
//     { src: "https://www.cdmi.in/sliders/NSDC1.jpg", alt: "NSDC" },
//     {
//       src: "https://www.cdmi.in/sliders/Ethical-Haking.webp",
//       alt: "Ethical Hacking",
//     },
//     { src: "https://www.cdmi.in/sliders/2.webp", alt: "Classroom Training" },
//     { src: "https://www.cdmi.in/sliders/5.webp", alt: "Digital Learning" },
//   ]);

//   return (
//     <div>
//       <Slider {...sliderSettings}>
//         {sliderImages.map((img, index) => (
//           <div key={index}>
//             <img
//               src={img.src}
//               alt={img.alt}
//               style={{ width: "100%", height: "400px", objectFit: "cover" }}
//             />
//           </div>
//         ))}
//       </Slider>

//       {/* This is critical — pass the setter down */}
//       <Admin setSliderImages={setSliderImages} />
//     </div>
//   );
// }

// export default Main;
