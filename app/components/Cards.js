
import React from "react";
import Image from "next/image";

function Cards() {
  return (
    <div className="mt-40">
      <section>
        <div className="flex justify-center items-center bg-[#030A1B]">
          <Image
            className="w-[640px]"
            src="/card-golden1.svg"
            width={200}
            height={200}
            alt="hero-golden"
          />
          <Image
            className="w-[830px]"
            src="/card-golden.svg"
            width={200}
            height={200}
            alt="hero-golden"
          />
          <div className="flex justify-center items-center  bg-[#00000066] text-5xl text-[#EBFAFF] font-semibold rounded-4xl absolute  w-[1050] mt-[250px] h-[70px]">
            <h1>Watching Golden Globe 2024 Movies</h1>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Cards;
