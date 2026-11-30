import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";

const Hero = () => {
  return (
    <section id="home" className="container mx-auto px-4 pt-16 md:pt-20">
      <div className="ml-14 md:ml-[230px] relative text-sm md:text-base">
        Hello! I Am <span className="text-[#7127BA]">Moutaz Mahmoud</span>
        <Image
          src="/Arrow.png"
          alt=""
          aria-hidden
          priority
          width={92}
          height={84}
          className="absolute w-[56px] h-auto left-[-56px] top-[-6px] md:w-[92px] md:left-[-84px] md:top-[-11px]"
        />
      </div>
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mt-7">
        <div className="shrink-0">
          <Image
            src="/Me.png"
            alt="Moutaz Mahmoud"
            priority
            width={250}
            height={250}
            className="w-44 md:w-[250px] h-auto"
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-5xl leading-tight">
            Frontend Developer building fast, polished web apps with{" "}
            <span className="text-[#7127BA]">React &amp; Next.js</span>
          </h1>
          <p className="mt-4 text-base md:text-lg opacity-80">
            I optimize every pixel for peak performance, because if the
            interface doesn&apos;t impress you, what else will?
          </p>
          <p className="mt-2 text-sm opacity-70">
            Currently a Software Engineer at{" "}
            <Link
              href="https://unlocal.co/home"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9857D3] hover:underline"
            >
              Unlocal
            </Link>
          </p>
          <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#7127BA] hover:bg-[#9857D3] text-white px-5 py-3 rounded-xl transition"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            )}
            <a
              href="#work"
              className="bg-[#2C1250] border-2 border-[#693B93] hover:border-[#9857D3] px-5 py-3 rounded-xl transition"
            >
              See my work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
