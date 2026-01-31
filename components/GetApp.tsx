import Button from "./Button";
import Image from "next/image";

const GetApp = () => {
  return (
    <section className="flexCenter w-full flex-col pb-[90px]">
      <div className="get-app">
        <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-8">
          <h2 className="bold-40 lg:bold-52 xl:max-w-[520px]">
            Start therapy with MindCare today
          </h2>
          <p className="regular-16 text-gray-10 max-w-xl">
            A calm, supportive space for healing and growth. Book an appointment
            or reach out with questions — we’re here for you.
          </p>

          <div className="flex w-full flex-col gap-3 whitespace-nowrap xl:flex-row">
            <Button
              title="Book Appointment"
              variant="btn_white"
              full
              href="/book"
            />
            <Button
              title="Contact Us"
              variant="btn_dark_green_outline"
              full
              href="/contact"
            />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end">
          
        </div>
      </div>
    </section>
  );
};

export default GetApp;
