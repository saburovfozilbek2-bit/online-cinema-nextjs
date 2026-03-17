"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const [footerData, setFooterData] = useState({
    links: [],
    socials: [],
  });

  useEffect(() => {
    // Bu yerda API'dan ma'lumot keladi deb tasavvur qilamiz
    // API strukturasi quyidagicha bo'lishi tavsiya etiladi
    const fetchData = async () => {
      const data = {
        links: [
          { name: "Get the Omni App", href: "#" },
          { name: "Help", href: "#" },
          { name: "Site Index", href: "#" },
          { name: "Omni Pro", href: "#" },
          { name: "Advertising", href: "#" },
          { name: "Omni Developer", href: "#" },
          { name: "Jobs", href: "#" },
          { name: "Privacy Policy", href: "#" },
        ],
        socials: [
          {
            iconUrl: "https://api.yourdomain.com/icons/facebook.svg",
            href: "#",
          },
          {
            iconUrl: "https://api.yourdomain.com/icons/instagram.svg",
            href: "#",
          },
          {
            iconUrl: "https://api.yourdomain.com/icons/linkedin.svg",
            href: "#",
          },
          {
            iconUrl: "https://api.yourdomain.com/icons/youtube.svg",
            href: "#",
          },
          {
            iconUrl: "https://api.yourdomain.com/icons/telegram.svg",
            href: "#",
          },
        ],
      };
      setFooterData(data);
    };

    fetchData();
  }, []);

  const firstRow = footerData.links.slice(0, 5);
  const secondRow = footerData.links.slice(5);

  return (
    <footer className="relative bg-[#020417] py-20 px-6 text-white overflow-hidden">
      <div className="absolute left-0 top-0 w-[40%] h-full bg-gradient-to-r from-[#030A1B]/60 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center gap-6 mb-24">
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {firstRow.map((link, idx) => (
              <FooterLink key={idx} item={link} />
            ))}
          </div>

          {/* 2-qator */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {secondRow.map((link, idx) => (
              <FooterLink key={idx} item={link} />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-[56px] mt-[50px]">  
          <Image
            className="w-[48px]"
            src="/footerfacebook.svg"
            width={50}
            height={50}
            alt="hero-img"
          />

          <Image
            className="w-[48px]"
            src="/footerinstagram.svg"
            width={50}
            height={50}
            alt="hero-img"
          />

          <Image
            className="w-[48px]"
            src="/footerlinked.svg"
            width={50}
            height={50}
            alt="hero-img"
          />

          <Image
            className="w-[48px]"
            src="/footeryoutube.svg"
            width={50}
            height={50}
            alt="hero-img"
          />

          <Image
            className="w-[48px]"
            src="/footercontainer.svg"
            width={50}
            height={50}
            alt="hero-img"
          />
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ item }) {
  return (
    <Link
      href={item.href}
      className="group flex items-center text-[17px] font-semibold tracking-tight hover:text-gray-300 transition-colors"
    >
      <span>{item.name}</span>
      <svg
        className="ml-1.5 w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-all group-hover:translate-x-0.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
      >
        <path d="M9 18l6-6-6-6" />
      </svg>
    </Link>
  );
}