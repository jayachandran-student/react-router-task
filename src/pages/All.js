import React from "react";
import BlogCard from "../components/BlogCard";

const All = () => {
  return (
    <div>
      <BlogCard image="/images/fullstack.jpg" title="Full Stack Developer Roadmap" />
      <BlogCard image="/images/supervised.jpg" title="What is Supervised Learning?" />
      <BlogCard image="/images/cybersecurity.jpg" title="Top 10 Cybersecurity Tools in 2024" />
      <BlogCard image="/images/career.jpg" title="5 Ways to Advance Your Tech Career" />
    </div>
  );
};

export default All;

