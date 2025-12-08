import Image from "next/image";
import React from "react";
import ServicesCard from "./ServicesCard";

const Services = () => {
  return (
    <div className="pt-20 pb-20 relative">
      <Image
        src="/images/service_bg.png"
        alt="bg"
        width={300}
        height={300}
        className="absolute right-0"
      />
      <div className="w-[80%] mx-auto">
        <h1 className="text-[#eeb956] text-lg font-medium tracking-wide ">
          Our Services
        </h1>
        <h2 className="text-3xl md:text-5xl mt-4 font-bold ">
          Crafting your digital <br/> story with passion
        </h2>
        <div className="grid mt-16 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-center">
          <ServicesCard image="/images/s1.png" icon="/images/sicon1.png" />

          <ServicesCard image="/images/s2.png" icon="/images/sicon2.png" />

          <ServicesCard image="/images/s3.png" icon="/images/sicon3.png" />

          <ServicesCard image="/images/s4.png" icon="/images/sicon4.png" />
        </div>
      </div>
    </div>
  );
};

export default Services;
