"use client";

import Image from "next/image";
import Button from "./Button";

const Hero = () => {
  return (
    <section className="max-container padding-container flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 xl:flex-row">
      

      {/* Left content */}
      <div className="relative z-20 flex flex-1 flex-col xl:w-1/2">
        {/* ✅ removed camp.svg (travel giveaway) */}
        <div className="absolute left-[-5px] top-[-30px] flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E6D4]">
          <span className="bold-20 text-[#6B4F3A]">M</span>
        </div>

        <h1 className="bold-52 lg:bold-88 text-[#3B2A1D]">MindCare Therapy</h1>

        <p className="regular-16 mt-6 text-gray-30 xl:max-w-[520px]">
          MindCare helps you feel supported, understood, and empowered through
          therapy that fits your life. Book a session and take the next step
          toward calm, clarity, and confidence.
        </p>

        {/* Ratings */}
        <div className="my-11 flex flex-wrap gap-5">
          <div className="flex items-center gap-2">
            {Array(5)
              .fill(1)
              .map((_, index) => (
                <Image src="/star.svg" key={index} alt="star" width={24} height={24} />
              ))}
          </div>

          {/* ✅ changed from blue to beige/brown */}
          <p className="bold-16 lg:bold-20 text-[#6B4F3A]">
            198k
            <span className="regular-16 lg:regular-20 ml-1 text-gray-30">
              Excellent Reviews
            </span>
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col w-full gap-3 sm:flex-row">
          <Button title="Book Appointment" variant="btn_green" href="/book" />
          <Button
            title="View Services"
            icon="/play.svg"
            variant="btn_white_text"
            href="/services"
          />
        </div>
      </div>

      {/* Right content */}
      <div className="relative flex flex-1 flex-col items-start gap-6">
        {/* ✅ Added hero image */}
        <Image
          src="/mindcare/hero.jpg"
          alt="MindCare Therapy"
          width={800}
          height={600}
          className="rounded-3xl object-cover w-full h-[340px] lg:h-[400px] border border-gray-20"
        />

        {/* Beige info card */}
        <div className="relative z-20 flex w-full max-w-[360px] flex-col gap-6 rounded-3xl bg-[#8B6F5A] px-7 py-8 shadow-md">
          <div className="flexBetween">
            <p className="regular-16 text-[#F3E6D4]">MindCare</p>
            
          </div>

          <div className="flex flex-col gap-2">
            <p className="regular-16 text-[#F3E6D4]/80">Availability</p>
            <p className="bold-20 text-white">Online Sessions</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="regular-16 text-[#F3E6D4]/80">Therapist</p>
            <p className="bold-20 text-white">Licensed Professionals</p>
          </div>

          <div className="flexBetween">
            <div className="flex flex-col">
              <p className="regular-16 text-[#F3E6D4]/80">Satisfaction</p>
              <p className="bold-20 text-white">98%</p>
            </div>

            <div className="flex flex-col">
              <p className="regular-16 text-[#F3E6D4]/80">Clients Supported</p>
              <p className="bold-20 text-white">150+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
