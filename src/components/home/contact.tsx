import site from "@/content/site.json";
import { FooterRow } from "../site-footer";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <div className="strip">
      <div className="in">
        <section id="contact" className="grid border-b border-line desk:grid-cols-2">
          <div className="px-(--pad) pt-14 pb-[30px] desk:py-[84px]">
            <h2 className="reveal text-[58px] desk:text-[clamp(58px,5vw,72px)] leading-none tracking-[-0.055em]">
              {site.contact.heading}
            </h2>
            <p className="mt-5 max-w-[440px] text-xl leading-[1.55]">{site.contact.body}</p>
          </div>
          <div className="border-line px-(--pad) pt-2.5 pb-12 desk:border-l desk:pt-[84px] desk:pb-16">
            <ContactForm />
          </div>
        </section>
        <FooterRow />
      </div>
    </div>
  );
}
