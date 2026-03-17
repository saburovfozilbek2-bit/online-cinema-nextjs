import React from 'react'
import Image from "next/image";

function premium () {
  return (
    <div className='mt-30'>
        <section>
        <div className="flex items-center justify-center gap-[px] bg-[#050a18]">
          <Image
            className="w-[320px]"
            src="/cards-3.svg"
            width={200}
            height={200}
            alt="hero-golden"
          />
          <Image
            className="w-[400px] mt-5 mb-[90px]"
            src="/cards-2.svg"
            width={200}
            height={200}
            alt="hero-golden"
          />
          <Image
            className="w-[320px] mt-5 mb-[90px]"
            src="/cards-3.svg"
            width={200}
            height={200}
            alt="hero-golden"
          />
        </div>
      </section>
    </div>
  )
}

export default premium