import Image from "next/image";

const FEATURES = [
  {
    title: "Confidential Sessions",
    desc: "Your privacy matters. Sessions are conducted in a safe and respectful environment.",
    icon: "/user.svg",
  },
  {
    title: "Flexible Scheduling",
    desc: "Book appointments based on your comfort. Options available for working professionals.",
    icon: "/calendar.svg",
  },
  {
    title: "Evidence-based Support",
    desc: "Approaches grounded in proven methods to support long-term emotional growth.",
    icon: "/tech.svg",
  },
  {
    title: "Calm, Client-first Experience",
    desc: "Clean UI, clear communication and support — without overwhelm or confusion.",
    icon: "/folded-map.svg",
  },
];

const Features = () => {
  return (
    <section className="max-container padding-container py-16">
      <div className="flex flex-col gap-4">
        <p className="uppercase tracking-wide text-purple-90 font-semibold">
          Why MindCare
        </p>
        <h2 className="bold-40 lg:bold-52">Support designed for real life</h2>
        <p className="regular-16 text-gray-30 max-w-2xl">
          We combine professional care with a calm experience — so you feel safe,
          supported, and clear at every step.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="rounded-3xl border border-gray-20 p-6"
          >
            <div className="flex items-center gap-3">
              <Image src={feature.icon} alt="icon" width={28} height={28} />
              <h3 className="bold-20 text-purple-90">{feature.title}</h3>
            </div>
            <p className="regular-14 text-gray-30 mt-3">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
