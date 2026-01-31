import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="flexCenter mb-12">
      <div className="padding-container max-container flex w-full flex-col gap-10">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-3">
              {/* ✅ Logo circle like Hero */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E6D4]">
                <span className="bold-20 text-[#6B4F3A]">M</span>
              </div>

              <span className="bold-18 text-[#3B2A1D]">MindCare</span>
            </Link>

            <p className="regular-14 text-[#6B4F3A] max-w-sm">
              MindCare helps individuals feel supported through therapy that is
              calm, structured, and client-first. Book your session with
              confidence.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-10">
            <div className="flex flex-col gap-4">
              <h4 className="bold-18 text-[#3B2A1D]">Pages</h4>
              <Link href="/" className="regular-14 text-[#6B4F3A] hover:underline">
                Home
              </Link>
              <Link
                href="/services"
                className="regular-14 text-[#6B4F3A] hover:underline"
              >
                Services
              </Link>
              <Link
                href="/contact"
                className="regular-14 text-[#6B4F3A] hover:underline"
              >
                Contact
              </Link>
              <Link href="/book" className="regular-14 text-[#6B4F3A] hover:underline">
                Book Appointment
              </Link>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4">
              <h4 className="bold-18 text-[#3B2A1D]">Contact</h4>
              <p className="regular-14 text-[#6B4F3A]">hello@mindcare.com</p>
              <p className="regular-14 text-[#6B4F3A]">+91 90000 00000</p>
              <p className="regular-14 text-[#6B4F3A]">Bangalore, India</p>
            </div>

            {/* Social */}
            <div className="flex flex-col gap-4">
              <h4 className="bold-18 text-[#3B2A1D]">Social</h4>
              <div className="flex gap-4">
  <Link
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <Image src="/instagram.svg" alt="Instagram" width={22} height={22} />
  </Link>

  <Link
    href="https://twitter.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Twitter"
  >
    <Image src="/twitter.svg" alt="Twitter" width={22} height={22} />
  </Link>
</div>


              <p className="regular-14 text-[#6B4F3A] mt-2">
                Built by{" "}
                <span className="text-[#3B2A1D] font-semibold">Hima Shaju</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border bg-gray-20" />

        <p className="regular-14 w-full text-center text-[#6B4F3A]">
          © {new Date().getFullYear()} MindCare. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
