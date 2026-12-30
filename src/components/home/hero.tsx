import site from "@/content/site.json";
import { Marks } from "../marks";
import { Phone } from "./phone";

export function Hero() {
  const { status, heading, body, workLabel, resumeLabel } = site.hero;
  return (
    <section id="top" className="row desk:h-[681px]">
      <div className="w2 flex flex-col justify-end gap-5 px-(--pad) pt-14 pb-[34px] desk:gap-[26px] desk:pt-0 desk:pr-10 desk:pb-12">
        <p className="flex items-center gap-2.5 font-medium">
          <span aria-hidden="true" className="size-[9px] bg-ink" />
          {status}
        </p>
        <h1>{heading}</h1>
        <p className="max-w-[510px] text-lg leading-normal desk:text-xl desk:leading-normal">
          {body}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a className="bt" href="#projects">
            {workLabel}
          </a>
          <a className="bt o" href={site.resumeUrl}>
            {resumeLabel}
          </a>
        </div>
      </div>
      <Phone />
      <Marks />
    </section>
  );
}
