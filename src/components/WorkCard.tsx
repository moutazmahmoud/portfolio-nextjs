import React from "react";
import Image from "next/image";

type WorkCardProps = {
  title: string;
  description: string;
  date: string;
  company: string;
  icon: string;
};

const WorkCard = (props: WorkCardProps) => {
  return (
    <div
      className="p-8 py-12 rounded-2xl border-t-2 border-[#693B93] border-solid"
      style={{
        background:
          "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
      }}
    >
      <div className="flex items-center">
        <div className="w-[120px] min-w-[120px] h-[115px] relative">
          <Image
            src="/Ellipse1.png"
            alt="Ellipse1"
            priority
            width={111}
            height={42}
            className="object-contain w-[111px] absolute bottom-[4px]"
          />
          <Image
            src={props.icon}
            alt="icon"
            priority
            width={250}
            height={250}
            className="object-contain w-[100px] relative -rotate-6"
          />
          <DecorationCircle classes="top-[19px] left-[19px] bg-[#693B93]" />
          <DecorationCircle classes="bottom-[33px] left-[3.5px] bg-[#D9D9D9]" />
          <DecorationCircle classes="bottom-1/2 -right-[2.5px] bg-[#D9D9D9]" />
          <DecorationCircle classes="bottom-[11px] right-[17px] bg-[#693B93]" />
        </div>
        <div className="ml-4">
          <h2 className="text-[26px]">{props.title}</h2>
          <p className="text-[8px] mt-2">{props.description}</p>
          <button className="bg-[#2C1250] border-solid border-2 border-[#693B93] p-3 px-5 rounded-xl mt-3">
            LEARN MORE
          </button>
        </div>
      </div>
      <div></div>
    </div>
  );
};

const DecorationCircle = ({ classes }: { classes: string }) => {
  return (
    <div
      className={`absolute w-[4.8px] h-[4.5px] rounded-full ${classes}`}
    ></div>
  );
};

export default WorkCard;
