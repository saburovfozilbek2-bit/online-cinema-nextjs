import React from "react";
import Image from "next/image";
import { getPopularPeople } from "@/lib/tmdb";

async function Charactors() {
const allPeople = await getPopularPeople();
  
  // Extra filter to skip anyone marked as 'adult' in the metadata
  const familyFriendlyPeople = allPeople.filter(person => !person.adult);
  
  const imgBase = "https://image.tmdb.org/t/p/w500";
  return (
    <div className="bg-[#030A1B]">
      <section>
        <div className="flex items-center justify-between">
          <h1 className="text-4xl text-white font-semibold px-10">
            Continue watching
          </h1>
          <button className="text-[#228EE5] py-10 cursor-pointer">
            See More ➝
          </button>
        </div>
    <div className="flex items-center justify-center gap-[40px] mb-[129px] overflow-x-auto no-scrollbar px-10">
          {familyFriendlyPeople.slice(0, 6).map((person) => (
            <div key={person.id} className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="w-[180px] h-[180px] rounded-full overflow-hidden border-4 border-[#228EE5]/30 hover:border-[#228EE5] transition-all relative">
                <Image
                  className="object-cover"
                  src={person.profile_path ? `${imgBase}${person.profile_path}` : "/placeholder.png"}
                  fill
                  alt={person.name}
                />
              </div>
              <p className="text-white font-medium text-lg text-center">{person.name}</p>
            </div>
          ))}
        </div>
      </section>



      <section>
        <div className=" bg-[#228EE6]">
          <div className="text-center text-white">
            <h1 className="text-3xl font-semibold ">
              Family-friendly streaming
            </h1>
            <p className="mt-[20px]">
              create kids profile, set parental control, and choose rating
              levels. Easily findnew favvrites by srting by characters and using
              age filters.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <Image
              className="w-[320px]"
              src="/cards-chochqa.svg"
              width={200}
              height={200}
              alt="hero-golden"
            />
            <Image
              className="w-[428px]"
              src="/cards-panda.svg"
              width={200}
              height={200}
              alt="hero-golden"
            />
            <Image
              className="w-[536px]"
              src="/cards-raya.svg"
              width={200}
              height={200}
              alt="hero-golden"
            />
          </div>
        </div>
      </section>
          
    </div>
  );
}

export default Charactors;
