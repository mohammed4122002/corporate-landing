import React from "react";
import WorkProcessCard from "./WorkProcessCard";

const WorkProcess = () => {
  return (
    <div className="pt-24 pb-24 bg-white">
      <h1 className="text-[#b69974] text-lg text-center font-medium tracking-wide ">
        Work Process
      </h1>
      <h2 className=" text-[#1F242C] text-3xl md:text-5xl mt-4 font-bold text-center ">
        Transforming ideas into <br />
        digital reality
      </h2>
    <div className="w-[80%] mt-20 mx-auto grid grid-cols-1  lg:grid-cols-2 gap-y-14 gap-x-7 ">
          <WorkProcessCard number="01" title="Creative Craze" isExtraClass />
      <WorkProcessCard number="02" title="Brand Boost"  />
      <WorkProcessCard number="03" title="Media Minds" isExtraClass />
      <WorkProcessCard number="04" title="Media Minds"  />
    </div>
    </div>
  );
};

export default WorkProcess;
