import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

const Navbar = () => {
  return (
    <nav className="flexBetween max-container padding-container relative z-30 py-5">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
  <span className="bold-20 text-purple-90">MindCare</span>
</Link>


      {/* Nav Links */}
      <ul className="hidden h-full gap-12 lg:flex">
        <Link
          href="/"
          className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
        >
          Home
        </Link>

        <Link
          href="/services"
          className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
        >
          Services
        </Link>

        <Link
          href="/contact"
          className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
        >
          Contact
        </Link>
      </ul>

      {/* CTA Button */}
      <div className="lg:flexCenter hidden">
        <Button
          title="Book Now"
          icon="/user.svg"
          variant="btn_dark_green"
          href="/book"
        />
      </div>

      {/* Mobile menu icon */}
      <Image
        src="/menu.svg"
        alt="menu"
        width={32}
        height={32}
        className="inline-block cursor-pointer lg:hidden"
      />
    </nav>
  );
};

export default Navbar;
