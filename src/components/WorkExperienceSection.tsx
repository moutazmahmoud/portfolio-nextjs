import React from "react";
import {WorkCard} from "./WorkCard";
import { experiences } from "@/constants/experience";
const WorkExperience = () => {
  return (
    <section id="experience" className="container mx-auto mt-24 md:mt-32 relative px-4 scroll-mt-20">
      <div className="absolute w-[20rem] h-[24rem] md:w-[30rem] md:h-[35rem] rounded-full top-0 left-1/2 bg-radial to-70% from-[#763CAC] to-transparent -translate-x-1/2"></div>
      <h2 className="text-3xl md:text-[40px] relative">Work Experience</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10 relative overflow-hidden">
        {experiences.map((exp, index) => (
          <WorkCard
            key={exp.title}
            title={exp.title}
            description={exp.description}
            date={exp.date}
            company={exp.company}
            icon={exp.icon}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
