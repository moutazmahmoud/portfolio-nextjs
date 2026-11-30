import Link from "next/link";
import React from "react";

const NavbarItems = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/#work" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-10 bg-[#1A0B2E]/95 backdrop-blur p-4 font-sans">
      <div className="container flex mx-auto justify-between items-center gap-4">
        <Link href="/" className="font-bold shrink-0">
          M M
        </Link>
        <div className="flex gap-4 md:gap-6 overflow-x-auto whitespace-nowrap text-sm md:text-base [scrollbar-width:none]">
          {NavbarItems.map((item) => (
            <Link
              href={item.href}
              key={item.name}
              className="hover:text-[#9857D3] transition"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
