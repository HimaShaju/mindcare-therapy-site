import Image from "next/image";

export default function ServicesPage() {
  return (
    <main className="max-container padding-container py-16">
      <h1 className="bold-52 mb-4 text-[#3B2A1D]">Services</h1>
      <p className="regular-16 text-[#6B4F3A] max-w-2xl">
        At MindCare, we offer therapy and counseling services designed to help
        you feel grounded, supported, and confident in your next steps.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
        {/* Services cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-20 p-6 bg-white">
            <h2 className="bold-20 text-[#3B2A1D]">Anxiety & Stress Management</h2>
            <p className="regular-16 text-[#6B4F3A] mt-2">
              Evidence-based tools to reduce stress, calm overthinking, and improve
              daily coping.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-20 p-6 bg-white">
            <h2 className="bold-20 text-[#3B2A1D]">Depression Support</h2>
            <p className="regular-16 text-[#6B4F3A] mt-2">
              Gentle, structured support to rebuild motivation, routine, and emotional balance.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-20 p-6 bg-white">
            <h2 className="bold-20 text-[#3B2A1D]">Relationship Counseling</h2>
            <p className="regular-16 text-[#6B4F3A] mt-2">
              Improve communication patterns, trust, and emotional safety in relationships.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-20 p-6 bg-white">
            <h2 className="bold-20 text-[#3B2A1D]">Self-esteem & Confidence</h2>
            <p className="regular-16 text-[#6B4F3A] mt-2">
              Build clarity, boundaries, and confidence through therapy that fits your pace.
            </p>
          </div>
        </div>

        {/* Services image */}
        <div className="rounded-3xl overflow-hidden border border-gray-20">
          <Image
            src="/mindcare/services.jpg"
            alt="MindCare Services"
            width={800}
            height={800}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </main>
  );
}
