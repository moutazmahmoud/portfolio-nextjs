import Link from "next/link";
import React from "react";

const NavbarItems = [
  { name: "Home", href: "/" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

const Navbar = () => {
  return (
      <div className=" bg-[#1A0B2E] p-4 font-sans">
        <div className="container flex mx-auto justify-between items-center">
          <div className="font-bold">M M</div>
          <div className="flex gap-4">
            {NavbarItems.map((item) => (
              <Link href={item.href} key={item.name}>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
  );
};

export default Navbar;
