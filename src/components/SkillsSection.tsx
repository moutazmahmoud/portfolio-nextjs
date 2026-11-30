import React from "react";
import Image from "next/image";

const SkillsSection = () => {
  return (
    <div id="skills" className="container mx-auto mt-40">
      <div className="max-w-2xl mx-auto text-center text-[24px]">
        I&apos;m currently seeking to join a{" "}
        <span className="text-[#A362FF]">cross-functional</span> team
        <div className="text-[16px]">
          that values improving people&apos;s lives through accessible,
          user-focused experiences.
        </div>
      </div>
      <div className="w-full">
        <Image
          src="/Skills.svg"
          alt="Skills"
          width={895}
          height={657}
          className="w-[80%] mt-8 mx-auto"
        />
      </div>
    </div>
  );
};

export default SkillsSection;
