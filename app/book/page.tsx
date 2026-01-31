"use client";

import { useState } from "react";
import Image from "next/image";

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-container padding-container py-16">
      <h1 className="bold-52 mb-4 text-[#3B2A1D]">Book an Appointment</h1>
      <p className="regular-16 text-[#6B4F3A] max-w-2xl">
        Choose a session type and preferred time. We’ll confirm your appointment shortly.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-gray-20 p-6 bg-white max-w-2xl"
        >
          <label className="bold-16 text-[#3B2A1D]">Full Name</label>
          <input
            className="mt-2 w-full rounded-xl border p-3"
            placeholder="Your name"
            required
          />

          <label className="bold-16 text-[#3B2A1D] mt-4 block">Email</label>
          <input
            className="mt-2 w-full rounded-xl border p-3"
            placeholder="Your email"
            type="email"
            required
          />

          <label className="bold-16 text-[#3B2A1D] mt-4 block">Session Type</label>
          <select className="mt-2 w-full rounded-xl border p-3" required>
            <option>Individual Therapy</option>
            <option>Couples Therapy</option>
            <option>First Consultation</option>
          </select>

          <label className="bold-16 text-[#3B2A1D] mt-4 block">Preferred Date</label>
          <input type="date" className="mt-2 w-full rounded-xl border p-3" required />

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-[#8B6F5A] px-6 py-3 text-white hover:opacity-90 transition"
          >
            Request Appointment
          </button>

          {/* ✅ Success Message like Contact */}
          {submitted && (
            <p className="mt-4 regular-14 text-green-600">
              ✅ Thank you! Your appointment request has been submitted.
            </p>
          )}
        </form>

        {/* Image */}
        <div className="rounded-3xl overflow-hidden border border-gray-20">
          <Image
            src="/mindcare/book.jpg"
            alt="Book Appointment"
            width={800}
            height={800}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </main>
  );
}
