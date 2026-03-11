"use client";

// import React, { useState } from "react";
// import Image from "next/image";

// type WorkCardProps = {
//   title: string;
//   description: string;
//   date: string;
//   company: string;
//   icon: string;
// };

// const WorkCard = (props: WorkCardProps) => {
//   const [transformStyle, setTransformStyle] = useState("");

//   // Handle tilt
// const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//   const card = e.currentTarget;
//   const rect = card.getBoundingClientRect();

//   const x = e.clientX - rect.left;
//   const y = e.clientY - rect.top;

//   const centerX = rect.width / 2;
//   const centerY = rect.height / 2;

//   // sensitivity
//   const tilt = 18; // lower = stronger tilt

//   const rotateX = ((y - centerY) / tilt) * -1;
//   const rotateY = (x - centerX) / tilt;

//   setTransformStyle(
//     `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`
//   );
// };

//   const handleMouseLeave = () => {
//     setTransformStyle(
//       "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)"
//     );
//   };

//   return (
//     <div
//       className="p-8 py-12 rounded-2xl border-t-2 border-[#693B93] border-solid"
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       style={{
//         background:
//           "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
//       }}
//     >
//       <div className="flex items-center gap-8">
//         <div className="w-[120px] min-w-[120px] h-[115px] relative">
//           <Image
//             src="/Ellipse1.png"
//             alt="Ellipse1"
//             priority
//             width={111}
//             height={42}
//             className="object-contain w-[111px] absolute bottom-[8px]"
//           />
//           <Image
//             src={props.icon}
//             alt="icon"
//             priority
//             width={100}
//             height={100}
//             className="object-contain max-w-[90px] max-h-[90px] relative ml-[20px]"
//           />
//           <DecorationCircle classes="top-[19px] left-[19px] bg-[#693B93]" />
//           <DecorationCircle classes="bottom-[33px] left-[3.5px] bg-[#D9D9D9]" />
//           <DecorationCircle classes="bottom-1/2 -right-[2.5px] bg-[#D9D9D9]" />
//           <DecorationCircle classes="bottom-[11px] right-[17px] bg-[#693B93]" />
//         </div>
//         <div className="">
//           <h2 className="text-[26px]">{props.title}</h2>
//           <p className="text-[8px] mt-2">{props.description}</p>
//           <button className="bg-[#2C1250] border-solid border-2 border-[#693B93] p-3 px-5 rounded-xl mt-3 text-[10px]">
//             LEARN MORE
//           </button>
//         </div>
//       </div>
//       <div></div>
//     </div>
//   );
// };

// const DecorationCircle = ({ classes }: { classes: string }) => {
//   return (
//     <div
//       className={`absolute w-[4.8px] h-[4.5px] rounded-full ${classes}`}
//     ></div>
//   );
// };

// export default WorkCard;

// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { motion, useMotionValue, useTransform } from "framer-motion";

// type WorkCardProps = {
//   title: string;
//   description: string;
//   date: string;
//   company: string;
//   icon: string;
// };

// const WorkCard = (props: WorkCardProps) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const openModal = () => setIsOpen(true);
//   const closeModal = () => setIsOpen(false);

//   // Motion values
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);

//   // Parallax layers
//   const iconRotateX = useTransform(y, [-50, 50], [15, -15]);
//   const iconRotateY = useTransform(x, [-50, 50], [-15, 15]);

//   // Card tilt
//   const rotateX = useTransform(y, [-50, 50], [12, -12]);
//   const rotateY = useTransform(x, [-50, 50], [-12, 12]);

//   // Glow position
//   const glowX = useTransform(x, (v) => `${v + 80}px`);
//   const glowY = useTransform(y, (v) => `${v + 80}px`);

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const posX = e.clientX - rect.left - rect.width / 2;
//     const posY = e.clientY - rect.top - rect.height / 2;

//     x.set(posX);
//     y.set(posY);
//   };

//   const handleMouseLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   return (
//     <>
//       <motion.div
//         onMouseMove={handleMouseMove}
//         onMouseLeave={handleMouseLeave}
//         style={{
//           rotateX,
//           rotateY,
//           transition: "0.45s ease-out",
//         }}
//         className="relative rounded-2xl border-t-2 border-[#693B93] border-solid will-change-transform"
//       >
//         {/* Glow that follows the mouse */}
//         <motion.div
//           style={{
//             left: glowX,
//             top: glowY,
//           }}
//           className="pointer-events-none absolute w-40 h-40 rounded-full bg-[#7127ba56] blur-2xl opacity-30"
//         />

//         {/* Background */}
//         <div
//           className="rounded-2xl p-6"
//           style={{
//             background:
//               "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
//           }}
//         >
//           <div className="flex items-center gap-8">
//             <div className="w-[120px] min-w-[120px] h-[115px] relative">
//               {/* Decoration circles (with small parallax) */}
//               <ParallaxCircle
//                 classes="top-[19px] left-[19px] bg-[#693B93]"
//                 x={x}
//                 y={y}
//               />
//               <ParallaxCircle
//                 classes="bottom-[33px] left-[3.5px] bg-[#D9D9D9]"
//                 x={x}
//                 y={y}
//               />
//               <ParallaxCircle
//                 classes="bottom-1/2 -right-[2.5px] bg-[#D9D9D9]"
//                 x={x}
//                 y={y}
//               />
//               <ParallaxCircle
//                 classes="bottom-[11px] right-[17px] bg-[#693B93]"
//                 x={x}
//                 y={y}
//               />

//               <motion.div
//                 style={{
//                   rotateX: iconRotateX,
//                   rotateY: iconRotateY,
//                 }}
//                 className="absolute bottom-0 w-[111px] min-w-[111px] h-[42px]"
//               >
//                 <Image
//                   src="/Ellipse1.png"
//                   alt="Ellipse1"
//                   priority
//                   width={111}
//                   height={42}
//                   className="object-contain w-[111px] absolute bottom-[8px]"
//                 />
//               </motion.div>

//               {/* Floating / parallax 3D icon */}
//               <motion.div
//                 style={{
//                   rotateX: iconRotateX,
//                   rotateY: iconRotateY,
//                 }}
//                 className="relative"
//               >
//                 <Image
//                   src={props.icon}
//                   alt="icon"
//                   priority
//                   width={100}
//                   height={100}
//                   className="object-contain max-w-[90px] max-h-[90px] relative ml-[20px]"
//                 />
//               </motion.div>
//             </div>

//             <div>
//               <h2 className="text-[26px]">{props.title}</h2>
//               <p className="text-[8px] mt-2">{props.description}</p>
//               <button
//                 onClick={openModal}
//                 className="bg-[#2C1250] border-solid border-2 border-[#693B93] p-3 px-5 rounded-xl mt-3 text-[10px]"
//               >
//                 LEARN MORE
//               </button>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//       {/* MODAL OVERLAY */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity"
//           onClick={closeModal}
//         >
//           {/* MODAL CARD */}
//           <div
//             onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
//             className="bg-[#1b0a2f] border-2 border-[#693B93] rounded-2xl p-10 w-[90%] max-w-[600px] transition-transform duration-500 scale-100 animate-modalIn relative"
//             style={{
//               background:
//                 "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
//             }}
//           >
//             {/* CLOSE BUTTON */}
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-4 text-white text-xl hover:text-[#c08eff]"
//             >
//               ✕
//             </button>

//             <h2 className="text-[30px] mb-3">{props.title}</h2>
//             <p className="text-[14px] text-gray-300 leading-6">
//               {props.longDescription ||
//                 "More detailed content about this project will appear here. You can add screenshots, tech stack, challenges, and what you learned."}
//             </p>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// // Parallax decoration circles
// const ParallaxCircle = ({
//   classes,
//   x,
//   y,
// }: {
//   classes: string;
//   x: number;
//   y: number;
// }) => {
//   const moveX = useTransform(x, (v) => v / 40);
//   const moveY = useTransform(y, (v) => v / 40);

//   return (
//     <motion.div
//       style={{ x: moveX, y: moveY }}
//       className={`absolute w-[4.8px] h-[4.5px] rounded-full ${classes} ease-in duration-100 transition-transform`}
//     />
//   );
// };

// expor"use client";

import {
  motion,
  AnimatePresence,
  delay,
  scale,
  mixVisibility,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { transform } from "next/dist/build/swc/generated-native";
import { X } from "lucide-react";

type WorkCardProps = {
  title: string;
  description: string;
  longDescription?: string;
  icon: string;
  date: string;
  company: string;
  index: number;
};

export const WorkCard = (props: WorkCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const staticRef = useRef<HTMLDivElement>(null);

  const [rect, setRect] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const [screen, setScreen] = useState({
    viewportWidth: 0,
    viewportHeight: 0,
    centerX: 0,
    centerY: 0,
  });

  useEffect(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    setScreen({
      viewportWidth: vw,
      viewportHeight: vh,
      centerX: vw / 2,
      centerY: vh / 2,
    });
  }, []);
  const centerX = screen.centerX;
  const centerY = screen.centerY;
  const cardVariants = {
    closed: {
      transition: { duration: 0.5, delay: 0.3 },
      scale: 1,
      transform: `translate(0, 0) scale(1)`,
      left: rect.x,
      top: rect.y,
      opacity: 0,
    },
    open: {
      transform: `translate(-50%,-50%) scale(1.5)`,
      left: centerX,
      top: centerY,
      transition: { duration: 0.9, delay: 0.8 },
      zIndex: 50,
      scaleX: 1.5,
      opacity: 1,
    },
  };

  useEffect(() => {
    if (staticRef.current) {
      const r = staticRef.current.getBoundingClientRect();
      console.log(r);
      setRect({
        x: r.x,
        y: r.y,
        width: r.width,
        height: r.height,
      });
    }
  }, []);

  const measureStaticCard = () => {
    if (!staticRef.current) return;

    const r = staticRef.current.getBoundingClientRect();
    setRect({
      x: r.x,
      y: r.y,
      width: r.width,
      height: r.height,
    });
  };

  const onOpenCard = () => {
    measureStaticCard(); // re-measure on every open

    setIsOpen(true);
  };

  useEffect(() => {
    if (isOpen) {
      // lock scroll
      document.body.style.overflow = "hidden";
    }
  }, [isOpen]);

  const onCloseCard = () => {
    // restore scroll
    setTimeout(() => {
      document.body.style.overflow = "";
    }, 2000);
    setIsOpen(false);
  };

  console.log(rect);

  return (
    <div className="relative">
      {/* ===================================================
          1) NORMAL STATIC CARD (NOT ANIMATED)
      ==================================================== */}
      <div
        className="p-8 py-12 rounded-2xl border-t-2 border-[#693B93]"
        ref={staticRef}
        style={{
          background:
            "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
        }}
      >
        <div className="flex items-center gap-8">
          <div className="relative w-[120px] h-[115px]">
            <Image
              src={props.icon}
              width={90}
              height={90}
              alt=""
              className="object-contain ml-[20px]"
            />
          </div>

          <div>
            <h2 className="text-[26px]">{props.title}</h2>
            <p className="text-[10px] mt-2 opacity-70">{props.description}</p>
            <button
              className="bg-[#2C1250] border-2 border-[#693B93] p-3 px-5 rounded-xl mt-3 text-[10px]"
              onClick={() => onOpenCard()}
            >
              LEARN MORE
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================
          2) ANIMATED COPY — TRANSITIONS BETWEEN BOTH STATES
      ==================================================== */}

      {/* ===================================================
            3) MODAL + ANIMATED COPY OF CARD
            ==================================================== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.75 } }}
            exit={{ opacity: 0, transition: { duration: 1.5, delay: 1.5 } }}
            onClick={() => onCloseCard()}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {/* {!isOpen && ( */}
        <motion.div
          key="card-closed"
          // layoutId={`card-${props.title}`}
          className={
            `card-closed fixed p-8 py-12 rounded-2xl border-t-2 border-[rgb(105,59,147)] cursor-pointer ` +
            (isOpen ? "z-40" : "pointer-events-none")
          }
          style={{
            // transition: "all 0.5s ease-in-out 0.5s ",
            width: rect.width,
            height: rect.height,
            background:
              "linear-gradient(to right, #170428 7%, #251043 34%, #38126D 57%, #961045 85%, #190634 100%)",
          }}
          variants={cardVariants}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
        >
          <div className="flex items-center gap-8">
            <motion.div
              layoutId={`icon-${props.title}`}
              className="relative w-[120px] h-[115px]"
            >
              <Image
                src={props.icon}
                width={90}
                height={90}
                alt=""
                className="object-contain ml-[20px]"
              />
            </motion.div>

            <div>
              <motion.h2
                layoutId={`title-${props.title}`}
                className="text-[26px]"
              >
                {props.title}
              </motion.h2>

              <motion.p
                layoutId={`desc-${props.title}`}
                className="text-[10px] mt-2 opacity-70"
              >
                {props.description}
              </motion.p>
              <motion.button
                className="bg-[#2C1250] border-2 border-[#693B93] p-3 px-5 rounded-xl mt-3 text-[10px]"
                onClick={() => onOpenCard()}
              >
                LEARN MORE
              </motion.button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// {isOpen && (
//           <>
//             {/* MODAL CARD TRANSFORMATION */}
//             <motion.div
//               key="card-open"
//               layoutId={`card-${props.title}`}
//               className="fixed z-50 top-1/2 left-1/2 w-[90%] max-w-[650px] rounded-2xl p-10 shadow-xl"
//               initial={{ opacity: 0 }}
//               animate={{
//                 opacity: 1,
//                 transition: { duration: 0.4, delay: 2.5 }, // all delayed EXCEPT overlay
//               }}
//               exit={{
//                 opacity: 0,
//                 transition: { duration: 0.3, delay: 2.1 },
//               }}
//               style={{
//                 background:
//                   "linear-gradient(to right, #130428 7%, #251043 34%, #38126D 57%, #261045 85%, #190634 100%)",
//                 transform: "translate(-50%, -50%)",
//               }}
//             >
//               <button
//                 onClick={() => setIsOpen(false)}
//                 className="absolute top-5 right-6 text-white text-xl"
//               >
//                 ✕
//               </button>

//               <motion.div layoutId={`icon-${props.title}`} className="mb-6">
//                 <Image
//                   src={props.icon}
//                   width={120}
//                   height={120}
//                   alt=""
//                   className="mx-auto"
//                 />
//               </motion.div>

//               <motion.h2
//                 layoutId={`title-${props.title}`}
//                 className="text-[32px] mb-3 text-center"
//               >
//                 {props.title}
//               </motion.h2>

//               <motion.p
//                 layoutId={`desc-${props.title}`}
//                 className="text-[14px] opacity-80 leading-6 text-center"
//               >
//                 {props.longDescription ??
//                   "Extended information about this project…"}
//               </motion.p>
//             </motion.div>
//           </>
//         )}
