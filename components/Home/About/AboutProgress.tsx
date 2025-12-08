"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaBullseye, FaCode, FaChartLine } from "react-icons/fa";

const ProgressCircle = ({ percentage, icon }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = visible
    ? circumference - (percentage / 100) * circumference
    : circumference;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.4 }
    );
    ref.current && observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative flex h-32 w-32 items-center justify-center">
      <svg className="h-32 w-32 -rotate-90">
        <circle
          cx="64"
          cy="64"
          r={radius}
          strokeWidth="8"
          className="fill-none stroke-gray-200"
        />
        <circle
          cx="64"
          cy="64"
          r={radius}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="fill-none stroke-[#9f7c4e] transition-all duration-1000 ease-out"
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute flex flex-col items-center">
        <span className="text-[#9f7c4e] text-lg">{icon}</span>
        <span className="text-lg font-bold text-gray-800">
          {percentage}%
        </span>
      </div>
    </div>
  );
};

const AboutProgress = () => {
  const progressData = [
    { id: 1, title: "Design", percentage: 90, icon: <FaBullseye /> },
    { id: 2, title: "Development", percentage: 85, icon: <FaCode /> },
    { id: 3, title: "Marketing", percentage: 80, icon: <FaChartLine /> },
  ];

  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-8 py-6 md:grid-cols-3">
      {progressData.map(item => (
        <div
          key={item.id}
          className="flex flex-col items-center rounded-2xl bg-white p-6 shadow-lg"
        >
          <ProgressCircle
            percentage={item.percentage}
            icon={item.icon}
          />
          <h3 className="mt-4 font-semibold text-gray-800">
            {item.title}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default AboutProgress;
