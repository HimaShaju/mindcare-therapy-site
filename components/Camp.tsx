import Image from "next/image";

const Camp = () => {
  return (
    <section className="max-container padding-container py-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-3 max-w-xl">
          <p className="uppercase tracking-wide text-purple-90 font-semibold">
            Our Support Areas
          </p>
          <h2 className="bold-40 lg:bold-52">
            Therapy support that meets you where you are
          </h2>
          <p className="regular-16 text-gray-30">
            MindCare provides evidence-based therapy in a calm, structured space.
            Whether you’re feeling overwhelmed, stuck, or emotionally drained, we
            help you build clarity and confidence.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:w-[520px]">
          <div className="rounded-3xl border border-gray-20 p-6">
            <h3 className="bold-20 text-purple-90">Anxiety & Stress</h3>
            <p className="regular-14 text-gray-30 mt-2">
              Reduce overthinking, panic, and stress with practical coping tools.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-20 p-6">
            <h3 className="bold-20 text-purple-90">Depression Support</h3>
            <p className="regular-14 text-gray-30 mt-2">
              Gentle support to rebuild routine, motivation, and emotional strength.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-20 p-6">
            <h3 className="bold-20 text-purple-90">Relationships</h3>
            <p className="regular-14 text-gray-30 mt-2">
              Improve communication, boundaries, emotional safety, and trust.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-20 p-6">
            <h3 className="bold-20 text-purple-90">Self-esteem</h3>
            <p className="regular-14 text-gray-30 mt-2">
              Build confidence, clarity, and healthier patterns of thinking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Camp;
