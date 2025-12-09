"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { BiCalendar } from "react-icons/bi";
import { FaRegFolderOpen } from "react-icons/fa";

type Props = {
  image: string;
  title: string;
};

const BlogCard = ({ image, title }: Props) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-60, 60], [12, -12]);
  const rotateY = useTransform(x, [-60, 60], [-12, 12]);

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="group relative rounded-2xl bg-gradient-to-b from-[#f9f9f9] to-[#efefef] shadow-lg hover:shadow-[0_30px_80px_rgba(182,153,116,0.35)]"
    >
      {/* Gold Glow */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,#b69974_0%,transparent_55%)] opacity-0 group-hover:opacity-40 transition duration-500" />

      {/* Image Layer */}
      <motion.div
        style={{ translateZ: 60 }}
        className="relative overflow-hidden rounded-t-2xl"
      >
        <Image
          src={image}
          alt="blog image"
          width={400}
          height={260}
          className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ translateZ: 90 }}
        className="relative p-6 bg-white/90 backdrop-blur rounded-b-2xl"
      >
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <FaRegFolderOpen className="text-[#b69974] text-lg" />
            <span>Category</span>
          </div>

          <div className="flex items-center gap-2">
            <BiCalendar className="text-[#b69974] text-lg" />
            <span>20 Aug, 2023</span>
          </div>
        </div>

        {/* Title */}
        <motion.h3
          style={{ translateZ: 120 }}
          className="mt-6 text-lg font-bold text-gray-700 transition-colors duration-300 group-hover:text-[#b69974]"
        >
          {title}
        </motion.h3>
      </motion.div>
    </motion.div>
  );
};

export default BlogCard;
