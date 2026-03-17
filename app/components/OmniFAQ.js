"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is Omni ?",
    answer:
      "Omni — bu sizning kundalik hayotingizni osonlashtiruvchi, aqlli va qiziqarli AI platformasi...",
  },
  {
    question: "How do I Get Help If I Have Any Issues?",
    answer: "Muammo chiqsa, 24/7 ishlaydigan in-app chat orqali...",
  },
  {
    question: "Is Omni Good For Kids & Families?",
    answer: "Ha! Omni oila uchun maxsus rejimda ishlaydi...",
  },
  {
    question: "How much Does Omni Cost?",
    answer: "Bepul tarif mavjud. Pro tarif oyiga $9 dan boshlanadi...",
  },
];

export default function OmniFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#030A1B] min-h-screen py-16 px-6" id="faq">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12 tracking-tighter">
          The Omni Questions Everyone's Asking
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[#e11d8a] bg-[#0a1121] rounded-3xl overflow-hidden hover:border-[#f472b6] transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group focus:outline-none"
              >
                <span className="text-xl font-medium text-white group-hover:text-pink-200 transition-colors">
                  {faq.question}
                </span>
                <span
                  className={`text-3xl text-pink-400 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <img src="./arrow-down.svg" width={20} alt="" />
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-8 pb-8 text-lg text-gray-300 leading-relaxed border-t border-[#1f2a44]">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
