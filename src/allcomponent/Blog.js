import React from "react";
import Cardd from "./Cardd";
import Blogtop from "./Blogtop";
import Blogbootom from "./Blogbootom";

const Blog = () => {
  const Cards = [
    {
      id: 1,
      img: "https://www.cdmi.in/blogs/thumbnail/C_programming_language_training_institute_in_Mota_Varachha.jpg",
      title:
        "Building a UI/UX Portfolio That Gets You Hired: Tips from Industry",
      text: "Your portfolio is your key to leaving a lasting impression while applying for a job in the cutthroat area of UI/UX design. It's not only",
    },
    {
      id: 2,
      img: "https://www.cdmi.in/blogs/thumbnail/It_training_institute_in_Mota_Varachha.jpg",
      title:
        "A Complete Guide to Publishing Your First Android App on Google Play",
      text: "For any developer, releasing an Android app on Google Play is a thrilling achievement. Whether you’re a beginner or an experienced",
    },
    {
      id: 3,
      img: "https://www.cdmi.in/blogs/thumbnail/Best_Animation_training_institute.jpg",
      title: "How to Boost Flutter App Performance: Tips and Tricks",
      text: "Flutter's versatility, efficiency, and capacity to create high-performing apps for iOS and Android from a single codebase have made",
    },
    {
      id: 4,
      img: "https://www.cdmi.in/blogs/thumbnail/Short_term_course_training_institute.jpeg",
      title: "The Future of Data Science: Revolution of AI",
      text: "The world of data science has evolved rapidly over the past decade, and the pace of change shows no signs of slowing down.",
    },
    {
      id: 5,
      img: "https://www.cdmi.in/blogs/thumbnail/wordpress_training_institute_in_surat.jpg",
      title: "Getting Started with iOS App Development",
      text: "The Ultimate Guide to iOS App Development: Creating Apps from Scratch Introduction of iOS App Development iOS App Developmen",
    },
    {
      id: 6,
      img: "https://www.cdmi.in/blogs/thumbnail/Civil_engineering_training_institute_in_rander.jpg",
      title: "Future Trends in Game Development",
      text: "What is Game Development? IT industry is the fastest growing industry in the globe. In 2020 worldwide 7.26 Million users use t",
    },
  ];

  return (
    <>
      <Blogtop />
      <div className="card-container">
        {Cards.map((card) => (
          <Cardd key={card.id} alldata={card} />
        ))}
      </div>
      <Blogbootom />
    </>
  );
};

export default Blog;
