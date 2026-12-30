import site from "@/content/site.json";
import { Marks } from "../marks";

export function About() {
  const { heading, body, facts } = site.about;
  return (
    <section id="about" className="row">
      <div className="w2 px-(--pad) py-11 desk:py-[68px] desk:pr-10">
        <h2 className="reveal">{heading}</h2>
        <p className="mt-4 max-w-[540px] desk:mt-[22px] desk:text-[19px]">{body}</p>
      </div>
      <dl className="w2 grid grid-cols-2 border-line max-desk:border-t desk:border-l">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="flex min-h-28 flex-col justify-end border-line px-(--pad) py-5 desk:py-7 even:border-l nth-[-n+2]:border-b"
          >
            <dt className="text-sub">{label}</dt>
            <dd className="text-[19px] leading-tight desk:text-[22px] desk:leading-tight font-semibold tracking-[-0.02em]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <Marks at={[0, 50, 75, 100]} />
    </section>
  );
}
