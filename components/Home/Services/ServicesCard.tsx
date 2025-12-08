import Image from "next/image";
import React from "react";
type Props = {
  image: string;
  icon: string;
};
const ServicesCard = ({ icon, image }: Props) => {
  return (
    <div className="rounded-lg group overflow-hidden bg-white w-fit shadow-sm shadow-[#b69974] hover:shadow-2xl transition-shadow duration-300 mx-auto">
      <div className="relative">
        <Image src={image} alt="service" width={300} height={179} />
        <div className="w-22 h-22 group-hover:bg-black transition-all duration-300 z-10 ml-auto rounded-lg flex items-center justify-center flex-col bg-[#b69974] absolute right-0 bottom-0 -mb-11 mr-4">
          <Image src={icon} alt="icon" width={60} height={60} />
        </div>
      </div>
      <div className="p-4">
        <div className="w-16 mt-6 h-px bg-gray-700 "></div>
        <h3 className="text-sm mt-2 text-gray-700 ">Service Title</h3>
        <p className="text-gray-800 mb-4 mt-2 font-semibold ">Work Form Home</p>
      </div>
    </div>
  );
};

export default ServicesCard;
