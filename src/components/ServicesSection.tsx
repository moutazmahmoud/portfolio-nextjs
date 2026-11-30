import React from "react";
import { LayoutTemplate, AppWindow, Gauge } from "lucide-react";

const services = [
  {
    title: "Landing pages & websites",
    // DRAFT(content): written by Claude, review
    description:
      "Fast, mobile-first sites that turn visitors into enquiries, built with a business owner's eye for what customers need.",
    Icon: LayoutTemplate,
  },
  {
    title: "Web apps with React/Next.js",
    // DRAFT(content): written by Claude, review
    description:
      "Dashboards, booking and ordering systems built to scale with your business.",
    Icon: AppWindow,
  },
  {
    title: "Performance & UI fixes",
    // DRAFT(content): written by Claude, review
    description:
      "Speed up a slow site and polish its UI and accessibility, so visitors stay instead of bouncing.",
    Icon: Gauge,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="container mx-auto px-4 mt-24 md:mt-32 scroll-mt-20">
      <h2 className="text-3xl md:text-[40px]">Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
        {services.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="p-8 rounded-2xl border-t-2 border-[#693B93]"
            style={{
              background:
                "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
            }}
          >
            <Icon size={32} className="text-[#9857D3]" />
            <h3 className="text-xl md:text-[22px] mt-4">{title}</h3>
            <p className="text-sm mt-2 opacity-70 plus-text">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
