import React from "react";
import Link from "next/link";

const skillGroups = [
  { title: "Frontend", skills: ["React", "Next.js", "TypeScript", "Elm", "Tailwind CSS"] },
  { title: "Backend", skills: ["Node.js", "Express", "MongoDB"] },
  { title: "Mobile", skills: ["React Native"] },
];

const AboutSection = () => {
  return (
    <section id="about" className="container mx-auto px-4 mt-24 md:mt-32 scroll-mt-20">
      <h2 className="text-3xl md:text-[40px]">About me</h2>
      <p className="text-xl md:text-[21px] mt-4">
        I&apos;m a Software Engineer, currently at{" "}
        <Link
          href="https://unlocal.co/home"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9857D3] hover:underline"
        >
          Unlocal
        </Link>
        .
      </p>
      <div className="text-base md:text-[20px] mt-6 max-w-3xl space-y-4 opacity-90">
        <p>
          I&apos;m a self-taught Frontend Developer with 3+ years of experience
          crafting modern web interfaces using React, Next.js, TypeScript, and
          Tailwind CSS.
        </p>
        <p>
          I enjoy transforming UI concepts into production-ready experiences,
          optimising performance, accessibility, and code quality along the way.
        </p>
        <p>
          Recently, I&apos;ve also expanded into full-stack development using
          Node.js, Express, and MongoDB, especially while building real-world
          apps like my café ordering system. I&apos;m currently open to joining a
          team that values clean UI, thoughtful UX, and scalable engineering.
        </p>
        {/* DRAFT(content): written by Claude, review */}
        <p>
          I completed the 12-month ALX Software Engineering programme, and
          running my own business means I understand what owners need from a
          website: something that is fast, clear and brings in customers.
        </p>
        <p>
          I build clean, engaging digital interfaces that strike the perfect
          balance between user needs and business goals.
        </p>
      </div>

      <h3 className="text-2xl md:text-[28px] mt-12">Skills</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="p-6 rounded-2xl border-t-2 border-[#693B93] bg-[rgba(152,87,211,0.12)]"
          >
            <h4 className="text-[#9857D3] poppins-text">{group.title}</h4>
            <ul className="flex flex-wrap gap-2 mt-4">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="bg-[#2C1250] border border-[#693B93] rounded-full px-3 py-1 text-sm plus-text"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
