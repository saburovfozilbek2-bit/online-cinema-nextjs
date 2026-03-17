"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

function CollectionCard({ title, rasm, index, id, type }) {
  return (
    <Link href={`/collections/${id}?type=${type}&name=${title}`}>
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative group cursor-pointer w-[200px] h-[280px] flex-shrink-0"
    >
      {/* 3D Stack Layers - Creates depth like in your reference */}
      <div className="absolute inset-0 bg-white/5 translate-x-2 -translate-y-2 rounded-2xl -z-10 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500 ease-out" />
      <div className="absolute inset-0 bg-white/10 translate-x-1 -translate-y-1 rounded-2xl -z-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500 ease-out" />

      {/* Main Card Container */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#1a2235] transition-all duration-500 group-hover:border-[#228EE5]">
        
        {/* Brightness adjusted to 90% so it's not too dark */}
        <img
          src={rasm}
          alt={title}
          className="w-full h-full object-cover brightness-90 group-hover:brightness-110 group-hover:scale-110 transition-all duration-700 ease-in-out"
          />

        {/* Light Glassmorphism Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Text Branding - Moved to bottom for better visibility */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
          <span className="text-white text-xl font-black uppercase tracking-wider drop-shadow-md">
            {title}
          </span>
          
          {/* Animated Accent Line */}
          <div className="h-[3px] w-0 bg-[#228EE5] group-hover:w-full transition-all duration-500 rounded-full mt-1" />
          
          <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em] mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
            Browse All
          </p>
        </div>
      </div>
    </motion.div>
          </Link>
  );
}

export default CollectionCard;