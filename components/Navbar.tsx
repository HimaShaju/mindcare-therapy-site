"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "./Button";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flexBetween max-container padding-container relative z-30 py-5">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <span className="bold-20 text-[#3B2A1D]">MindCare</span>
      </Link>

      {/* Nav Links (Desktop only) */}
      <ul className="hidden h-full gap-12 lg:flex">
        <Link
          href="/"
          className="regular-16 text-[#6B4F3A] flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
        >
          Home
        </Link>

        <Link
          href="/services"
          className="regular-16 text-[#6B4F3A] flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
        >
          Services
        </Link>

        <Link
          href="/contact"
          className="regular-16 text-[#6B4F3A] flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
        >
          Contact
        </Link>
      </ul>

      {/* CTA Button (Desktop only) */}
      <div className="lg:flexCenter hidden">
        <Button
          title="Book Now"
          icon="/user.svg"
          variant="btn_dark_green"
          href="/book"
        />
      </div>

      {/* Mobile menu icon */}
      <button
        className="inline-block cursor-pointer lg:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle Menu"
      >
        <Image src="/menu.svg" alt="menu" width={32} height={32} />
      </button>

      {/* ✅ Mobile dropdown menu */}
      {open && (
        <div className="absolute right-6 top-20 w-[220px] rounded-2xl border border-gray-20 bg-white shadow-md lg:hidden">
          <div className="flex flex-col p-4 gap-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="regular-16 text-[#6B4F3A] hover:font-bold"
            >
              Home
            </Link>

            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="regular-16 text-[#6B4F3A] hover:font-bold"
            >
              Services
            </Link>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="regular-16 text-[#6B4F3A] hover:font-bold"
            >
              Contact
            </Link>

            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#8B6F5A] px-5 py-2 text-center text-white hover:opacity-90 transition"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
