"use client"

import Image from "next/image"
import Tilt from "react-parallax-tilt"

const PROJECT_IMAGES = [
  "/images/p1.jpg",
  "/images/p2.jpg",
  "/images/p3.jpg",
  "/images/p4.jpg",
  "/images/p5.jpg",
  "/images/p6.jpg",
]

export default function Project() {
  return (
    <div className="pt-20 pb-20 bg-black">
      <h2 className="text-[#b69974] text-lg text-center tracking-wide">
        Portfolio
      </h2>

      <h1 className="text-3xl md:text-5xl mt-4 text-white font-bold text-center">
        Transforming ideas into <br /> digital reality
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-24 w-[85%] mx-auto">
        {PROJECT_IMAGES.map((src, i) => (
          <Tilt
            key={i}
            tiltMaxAngleX={18}
            tiltMaxAngleY={18}
            perspective={1200}
            transitionSpeed={1200}
            glareEnable
            glareMaxOpacity={0.15}
            scale={1.04}
            className="group relative"
          >
            <div className="relative h-[520px] rounded-2xl bg-gradient-to-b from-[#111] to-black shadow-[0_40px_80px_rgba(0,0,0,0.8)] overflow-visible">

              {/* base shadow */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[65%] h-6 bg-black/60 blur-2xl z-0" />

              {/* image floating from bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-12 group-hover:-translate-y-6 transition-transform duration-700 ease-out z-10">
                <Image
                  src={src}
                  width={450}
                  height={550}
                  alt="project"
                  className="rounded-xl shadow-[0_30px_80px_rgba(182,153,116,0.25)]"
                />
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </div>
  )
}
