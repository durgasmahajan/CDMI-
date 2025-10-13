import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Top from "./allcomponent/Top";
import Nav from "./allcomponent/Nav";
import Footer from "./allcomponent/Footer";

import Main from "./allcomponent/Main";

import About_Us from "./allcomponent/About_Us";
import Blog from "./allcomponent/Blog";

import GalleryProps from "./allcomponent/Gallaryprops";
// import Contact from "./allcomponent/Contact";
import Contactprop from "./allcomponent/Contactprop";

const App = () => {
  return (
    <BrowserRouter>
      <Top />
      <Nav />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/Gallery" element={<GalleryProps />} />
        <Route path="/about_us" element={<About_Us />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contactprop />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;

// import React from "react";
// import { BrowserRouter } from "react-router-dom";
// import Main from "./allcomponent/Main";

// const App = () => {
//   return (
//     <BrowserRouter>
//       <Main />
//     </BrowserRouter>
//   );
// };

// export default App;
