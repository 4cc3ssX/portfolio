import projects from "@/content/projects.json";
import { Marks } from "../marks";
import { CodeKeys, MakeupPans, QuestionCards, StreetMap } from "./art";
import { CopyInstall, LiveCode } from "./live-code";
import { MoreProjects } from "./more-projects";

export function Projects() {
  const { navibite, raven, yeona, totp } = projects;
  return (
    <section id="projects">
      <div className="hd">
        <h2 className="reveal">Things I’ve built and helped build</h2>
        <Marks />
      </div>

      <article className="row">
        <div className="w2 relative h-[281px] desk:h-auto desk:min-h-[456px]">
          <StreetMap />
        </div>
        <div className="c w2 flex flex-col gap-2.5 desk:gap-3">
          <div className="flex items-baseline justify-between gap-5">
            <h3>{navibite.name}</h3>
            <p className="mono">{navibite.when}</p>
          </div>
          <p>{navibite.body}</p>
          <ul className="list">
            {navibite.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className="mt-2 text-base text-sub">{navibite.stack}</p>
          <div className="mt-auto flex flex-wrap gap-2.5 max-desk:pt-3">
            <a className="bt" href={navibite.appUrl}>
              Get the app
            </a>
            <a className="bt o" href={navibite.siteUrl}>
              Visit the website
            </a>
          </div>
        </div>
        <Marks />
      </article>

      <div className="row">
        {[
          { ...raven, art: <QuestionCards /> },
          { ...yeona, art: <MakeupPans /> },
        ].map(({ name, when, body, stack, url, linkLabel, art }) => (
          <article key={name} className="c w2 flex flex-col gap-2.5">
            {art}
            <div className="mt-[22px] flex items-baseline justify-between gap-5">
              <h3>{name}</h3>
              <p className="mono">{when}</p>
            </div>
            <p>{body}</p>
            <p className="text-base text-sub">{stack}</p>
            <a className="bt o mt-2.5 self-start" href={url}>
              {linkLabel}
            </a>
          </article>
        ))}
        <Marks />
      </div>

      <article className="row">
        <div className="c w2">
          <CodeKeys />
          <h3 className="mt-[22px] wrap-anywhere">{totp.name}</h3>
          <p className="mt-2.5">{totp.body}</p>
          <div className="mt-[26px] flex flex-wrap gap-2.5">
            <CopyInstall command={totp.install} />
            <a className="bt o" href={totp.url}>
              View on GitHub
            </a>
          </div>
        </div>
        <div className="c w2 flex flex-col justify-between gap-4">
          <LiveCode />
          <pre tabIndex={0} aria-label="Usage example" className="sample">
            <code>{totp.usage}</code>
          </pre>
        </div>
        <Marks />
      </article>

      <MoreProjects />
    </section>
  );
}
