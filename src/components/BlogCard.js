import React from "react";
import "./BlogCard.css";

const BlogCard = ({ image, title }) => {
  return (
    <div className="blog-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
    </div>
  );
};

export default BlogCard;