import layers from "@/content/skills.json";
import { Marks } from "../marks";

export function Skills() {
  return (
    <section id="skills">
      <div className="hd">
        <h2 className="reveal">What I build with</h2>
        <Marks at={[0, 25, 100]} />
      </div>
      <dl>
        {layers.map(({ name, tools }) => (
          <div
            key={name}
            className="fill border-b border-line px-(--pad) py-4 desk:grid desk:min-h-[67px] desk:grid-cols-[320fr_904fr] desk:items-center desk:py-0"
          >
            <dt className="text-[19px] leading-[1.55] font-semibold">{name}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-0.5 desk:mt-0 desk:gap-x-[34px] desk:text-[19px]">
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
