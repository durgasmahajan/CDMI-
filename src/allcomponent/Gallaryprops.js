import Gallery from "./Gallery";
import Gallerystudent from "./Gallerystudent";
import galleryData from "./GalleryData";
import "./allcss/Blogtop.css";

const GalleryProps = () => {
  return (
    <div>
      <div className="blog-container">
        <h1 className="blog-title">Gallery</h1>
        <h4 className="blog-breadcrumb">Home / Gallery</h4>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          justifyContent: "center",
        }}
      >
        {galleryData.map((item, index) => (
          <Gallery key={index} image1={item.image} festive={item.festive} />
        ))}
      </div>

      <Gallerystudent />
    </div>
  );
};

export default GalleryProps;
