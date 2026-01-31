"use client";

import { useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-container padding-container py-16">
      <h1 className="bold-52 mb-4 text-[#3B2A1D]">Contact</h1>
      <p className="regular-16 text-[#6B4F3A] max-w-2xl">
        Have questions before booking? Send a message and we’ll get back to you
        within 24 hours.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Contact Info + Image */}
        <div className="rounded-3xl border border-gray-20 p-6 bg-white">
          <h2 className="bold-20 text-[#3B2A1D] mb-3">MindCare Clinic</h2>
          <p className="regular-16 text-[#6B4F3A]">Email: hello@mindcare.com</p>
          <p className="regular-16 text-[#6B4F3A]">Phone: +91 90000 00000</p>
          <p className="regular-16 text-[#6B4F3A]">Location: Bangalore, India</p>

          {/* ✅ Contact Image */}
          <div className="mt-6 rounded-3xl overflow-hidden border border-gray-20">
            <Image
              src="/mindcare/contact.jpg"
              alt="Contact MindCare"
              width={800}
              height={800}
              className="h-[320px] w-full object-cover"
            />
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-gray-20 p-6 bg-white"
        >
          <label className="bold-16 text-[#3B2A1D]">Your Name</label>
          <input
            className="mt-2 w-full rounded-xl border p-3"
            placeholder="Enter your name"
            required
          />

          <label className="bold-16 text-[#3B2A1D] mt-4 block">Email</label>
          <input
            type="email"
            className="mt-2 w-full rounded-xl border p-3"
            placeholder="Enter your email"
            required
          />

          <label className="bold-16 text-[#3B2A1D] mt-4 block">Message</label>
          <textarea
            className="mt-2 w-full rounded-xl border p-3"
            rows={3}
            placeholder="Write your message..."
            required
          />

          {/* ✅ Submit Button (Beige theme) */}
          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-[#8B6F5A] px-6 py-3 text-white hover:opacity-90 transition"
          >
            Submit
          </button>

          {/* ✅ Success Message */}
          {submitted && (
            <p className="mt-4 regular-14 text-green-600">
              ✅ Thank you! Your message has been submitted.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
