import site from "@/content/site.json";
import { Tube } from "../tube";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section id="contact" className="sec">
      <svg
        className="rib rib-contact"
        data-stage="grow"
        width="1440"
        height="900"
        viewBox="0 0 1440 900"
        aria-hidden="true"
      >
        <Tube
          d="M2400 0H1130A170 170 0 0 0 960 170V470A170 170 0 0 1 790 640H-1000"
          width={89.6}
          rim={0.55}
        />
      </svg>
      <div className="wrap relative grid gap-x-[72px] gap-y-10 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="flex flex-col gap-[22px]">
          <h2 className="text-[clamp(44px,5.2vw,76px)] leading-[1.02] font-semibold tracking-[-0.045em]">
            {site.contact.heading}
          </h2>
          <p className="max-w-[24em] text-xl leading-normal text-pretty">{site.contact.body}</p>
        </div>
        <div className="gl card reveal min-h-[560px] desk:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
