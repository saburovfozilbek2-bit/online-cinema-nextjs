import React from "react";
import Image from "next/image";

function studios() {
  return (
    <div className="">
      <section className="flex flex-col items-center justify-center">
        <h1 className="text-4xl text-white font-semibold px-10 ">
          Studios
        </h1>     
        <Image
          className="w-[1040px] mt-[50px] bg-[#020417] "
          src="/studios.svg"
          width={200}
          height={200}
          alt="hero-golden"
        />
      </section>
    </div>
  );
}

export default studios;
