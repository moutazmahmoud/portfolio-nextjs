import React from "react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="container mx-auto mt-20">
      <div className="ml-[230px] relative">
        Hello! I Am <span className="text-[#7127BA]">Moutaz Mahmoud</span>
        <Image
          src="/Arrow.png"
          alt="Moutaz Mahmoud"
          priority
          width={92}
          height={84}
          className="absolute left-[-84px] top-[-11px]"
        />
      </div>
      <div className="flex items-center mt-7">
        <div>
          <Image
            src="/Me.png"
            alt="Moutaz Mahmoud"
            priority
            width={250}
            height={250}
          />
        </div>
        <div>
          <div className="text-base">A Frontend Developer who</div>
          <div className="text-[50px]">Optimizes every pixel</div>
          <div className="text-[50px]">
            for peak <span className="text-[#7127BA]">Performance</span>...
          </div>
          <div className="text-[11px]">
            Because if the interface doesn&apos;t impress you, what else will?
          </div>
        </div>
      </div>
      <div className="mt-20">
        <div className="text-[50px]">I&apos;m a Software Engineer.| </div>
        <div className="text-[21px]">
          Currently, I&apos;m a Software Engineer at{" "}
          <Link href={"https://unlocal.co/home"}>Unlocal</Link>
        </div>
        <div className="text-[22px] mt-15 max-w-3xl">
          <div>
            I&apos;m a self-taught Frontend Developer with 3+ years of experience
            crafting modern web interfaces using React, Next.js, TypeScript, and
            Tailwind CSS.
            <div>
              I enjoy transforming UI concepts into production-ready
              experiences, optimising performance, accessibility, and code
              quality along the way.
            </div>
            Recently, I&apos;ve also expanded into full-stack development using
            Node.js, Express, and MongoDB, especially while building real-world
            apps like my café ordering system. I&apos;m currently open to joining a
            team that values clean UI, thoughtful UX, and scalable engineering.
          </div>
          <div>
            I build clean, engaging digital interfaces that strike the perfect
            balance between user needs and business goals.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
