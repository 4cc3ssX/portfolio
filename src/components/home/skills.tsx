import layers from "@/content/skills.json";

export function Skills() {
  return (
    <section id="skills" className="sec desk:pt-[150px]">
      <div className="wrap relative">
        <h2 className="h2">What I build with</h2>
        <dl className="mt-11 flex flex-col gap-3.5">
          {layers.map(({ name, tools }) => (
            <div key={name} className="layer">
              <dt className="text-[19px] font-semibold">{name}</dt>
              <dd className="flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <span key={tool} className="gl key reveal">
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
