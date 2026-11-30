import React from "react";
import SocialNav from "./SocialNav";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="container mx-auto px-4 mt-24 md:mt-32 max-w-prose text-center scroll-mt-20"
    >
      <h2 className="text-3xl md:text-[40px]">Contact</h2>
      <p className="mt-4 text-base md:text-lg opacity-90">
        I&apos;m currently looking to join a cross-functional team that values
        improving people&apos;s lives through accessible design. Or have a
        project in mind? Let&apos;s connect.
      </p>

      <SocialNav />
    </section>
  );
};

export default ContactSection;
