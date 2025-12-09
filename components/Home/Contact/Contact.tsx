"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const container = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.15, duration: 0.8 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Contact = () => {
  return (
    <section className="py-28 bg-gradient-to-b from-[#0b0b10] to-black overflow-hidden">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-10 w-[90%] lg:w-[80%] mx-auto"
      >
        {/* FORM */}
        <motion.div
          variants={item}
          className="lg:col-span-2 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-10 shadow-[0_50px_140px_rgba(0,0,0,0.8)]"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
            Let’s build something great
          </h2>

          <div className="space-y-6">
            <Input placeholder="Your Name" />
            <Input placeholder="Email Address" type="email" />
            <Input placeholder="Subject" />

            <textarea
              rows={5}
              placeholder="Tell us about your project"
              className="w-full rounded-2xl bg-transparent border border-white/20 px-6 py-4 text-white placeholder:text-white/40 outline-none transition focus:border-[#b69974] focus:shadow-[0_0_0_4px_rgba(182,153,116,0.25)]"
            />

            {/* BUTTON WITH RIPPLE */}
            <motion.button
              whileHover="hover"
              className="relative overflow-hidden w-full rounded-full bg-[#b69974] py-4 font-semibold uppercase tracking-wide text-black shadow-[0_25px_70px_rgba(182,153,116,0.55)]"
            >
              <span className="relative z-10">Send Message</span>

              {/* Ripple */}
              <motion.span
                variants={{
                  hover: { scale: 12, opacity: 0 },
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 h-6 w-6 rounded-full bg-white/40 -translate-x-1/2 -translate-y-1/2"
              />
            </motion.button>
          </div>
        </motion.div>

        {/* INFO CARDS */}
        <div className="space-y-6">
          <InfoCard
            icon={<FaPhoneAlt />}
            title="Call Us"
            value="+970 484 8203"
          />
          <InfoCard
            icon={<FaEnvelope />}
            title="Email"
            value="info@almahabba.ps"
          />
          <InfoCard
            icon={<FaMapMarkerAlt />}
            title="Location"
            value="Gaza – Palestine"
          />
        </div>
      </motion.div>
    </section>
  );
};

const Input = ({ placeholder, type = "text" }: any) => (
  <input
    type={type}
    placeholder={placeholder}
    className="w-full rounded-full bg-transparent border border-white/20 px-6 py-4 text-white placeholder:text-white/40 outline-none transition focus:border-[#b69974] focus:shadow-[0_0_0_4px_rgba(182,153,116,0.25)]"
  />
);

const InfoCard = ({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) => (
  <motion.div
    variants={item}
    whileHover={{ y: -6 }}
    className="flex items-center gap-5 rounded-2xl bg-[#b69974] p-6 shadow-lg hover:shadow-[0_30px_80px_rgba(182,153,116,0.65)] transition"
  >
    <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-xl text-[#b69974]">
      {icon}
    </div>

    <div>
      <p className="text-sm text-black/70 font-medium">{title}</p>
      <h3 className="text-lg font-bold text-black">{value}</h3>
    </div>
  </motion.div>
);

export default Contact;
