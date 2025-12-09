import React from "react";
import BlogCard from "./BlogCard";

const Blog = () => {
  return (
    <div className="pt-16 pb-16 bg-white ">
      <h2 className="text-[#b69974] text-center font-medium tracking-wide text-lg">
        Blog
      </h2>
      <h1 className="text-3xl md:text-5xl text-[#1F242C]  font-bold text-center ">
        Latest news & articles <br />
        From Our Blog
      </h1>
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-20">
        <div>
          <BlogCard
            image="/images/b1.png"
            title="Standard chunk of Lorem Ipsum Our Company"
          />
        </div>
        <div>
          <BlogCard
            image="/images/b2.png"
            title="Standard chunk of Lorem Ipsum Our Company"
          />
        </div>
        <div>
          <BlogCard
            image="/images/b3.png"
            title="Standard chunk of Lorem Ipsum Our Company"
          />
        </div>
      </div>
    </div>
  );
};

export default Blog;
