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
            src="/me.png"
            alt="Moutaz Mahmoud"
            priority
            width={250}
            height={250}
          />
        </div>
        <div>
          <div className="text-base">A Frontend Developer who</div>
          <div className="text-[50px]">Judges a product</div>
          <div className="text-[50px]">
            by its <span className="text-[#7127BA]">Interface</span>...
          </div>
          <div className="text-[11px]">
            Because if the interface doesn’t impress you, what else will?
          </div>
        </div>
      </div>
      <div className="mt-20">
        <div className="text-[50px]">I&apos;m a Software Engineer.| </div>
        <div className="text-[21px]">
          Currently, I&apos;m a Software Engineer at{" "}
          <Link href={"https://unlocal.co/home"}>Unlocal</Link>
        </div>
        <div className="text-[22px] mt-15">
          <div>
            A self-taught frontend developer with 3+ years of hands-on
            experience.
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
