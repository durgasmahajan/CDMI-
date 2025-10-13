import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./allcss/Main.css";
import About from "./About";
import Techprops from "./Techprops";
import Coursesprop from "./Coursesprop";
const sliderImages = [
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
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  lazyLoad: "ondemand",
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 1 } },
    { breakpoint: 768, settings: { slidesToShow: 1 } },
    { breakpoint: 480, settings: { slidesToShow: 1 } },
  ],
};
function Main() {
  return (
    <div>
      <Slider {...sliderSettings}>
        {sliderImages.map((img, index) => (
          <div key={index}>
            <img src={img.src} alt={img.alt} className="img" />
          </div>
        ))}
      </Slider>

      <Coursesprop />
      <About />
      <Techprops />
    </div>
  );
}
export default Main;

// import "./allcss/Main.css";

// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import About from "./About";
// import Techprops from "./Techprops";
// import Coursesprop from "./Coursesprop";

// function Main() {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     lazyLoad: "ondemand",
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: { slidesToShow: 1 },
//       },
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 1 },
//       },
//       {
//         breakpoint: 480,
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   };

//   return (
//     <div>
//       <Slider {...settings}>
//         <div>
//           <img
//             src="https://www.cdmi.in/sliders/NSDC1.jpg"
//             alt="Slide 1"
//             className="img"
//           />
//         </div>
//         <div>
//           <img
//             src="https://www.cdmi.in/sliders/Ethical-Haking.webp"
//             alt="Slide 2"
//             className="img"
//           />
//         </div>
//         <div>
//           <img
//             src="https://www.cdmi.in/sliders/2.webp"
//             alt="Slide 3"
//             className="img"
//           />
//         </div>
//         <div>
//           <img
//             src="https://www.cdmi.in/sliders/5.webp"
//             alt="Slide 4"
//             className="img"
//           />
//         </div>
//       </Slider>

//       <Coursesprop />
//       <About />
//       <Techprops />
//     </div>
//   );
// }

// export default Main;
