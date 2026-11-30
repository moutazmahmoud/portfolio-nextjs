import React from "react";
import {WorkCard} from "./WorkCard";
import { experiences } from "@/constants/experience";
const WorkExperience = () => {
  return (
    <div id="experience" className="container mx-auto mt-20 relative px-4">
      <div className="absolute w-[30rem] h-[35rem] rounded-full top-0 left-1/2 bg-radial to-70% from-[#763CAC] to-transparent -translate-x-1/2"></div>
      <h2 className="text-[40px] relative">Work Experience</h2>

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
    </div>
  );
};

export default WorkExperience;
