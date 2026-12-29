import site from "@/content/site.json";

export function About() {
  const { heading, body, facts } = site.about;
  return (
    <section
      id="about"
      className="wrap grid items-end gap-x-20 gap-y-10 pt-[170px] desk:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] desk:pt-[220px]"
    >
      <div className="flex flex-col gap-[26px]">
        <h2 className="text-[clamp(34px,3.9vw,56px)] leading-[1.1] font-semibold tracking-[-0.04em] text-pretty">
          {heading}
        </h2>
        {body.map((text) => (
          <p key={text} className="max-w-[34em] text-xl leading-normal text-pretty">
            {text}
          </p>
        ))}
      </div>
      <dl>
        {facts.map(({ label, value }) => (
          <div key={label} className="fact">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
