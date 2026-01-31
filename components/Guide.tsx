import Button from "./Button";
import Image from "next/image";

const GetApp = () => {
  return (
    <section className="flexCenter w-full flex-col pb-[90px]">
      {/* ✅ override get-app background to beige theme */}
      <div className="get-app !bg-[#F3E6D4] !text-[#3B2A1D] !bg-none">
        <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-8">
          <h2 className="bold-40 lg:bold-52 xl:max-w-[520px] text-[#3B2A1D]">
            Start therapy with MindCare today
          </h2>

          <p className="regular-16 max-w-xl text-[#6B4F3A]">
            A calm, supportive space for healing and growth. Book an appointment
            or reach out with questions — we’re here for you.
          </p>

          <div className="flex w-full flex-col gap-3 whitespace-nowrap xl:flex-row">
            <Button title="Book Appointment" variant="btn_green" full href="/book" />

            <Button
              title="Contact Us"
              variant="btn_dark_green_outline"
              full
              href="/contact"
            />
          </div>
        </div>

        {/* ✅ Replace travel phone image with MindCare therapy image */}
        <div className="flex flex-1 items-center justify-end">
          <Image
            src="/mindcare/guide.jpg"
            alt="MindCare Support"
            width={520}
            height={750}
            className="rounded-3xl object-cover border border-gray-20"
          />
        </div>
      </div>
    </section>
  );
};

export default GetApp;
