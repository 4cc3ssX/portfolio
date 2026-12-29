import projects from "@/content/projects.json";
import { Tube } from "../tube";
import { GroupChat, MakeupPans, StreetMap } from "./art";
import { CopyInstall, LiveCode } from "./live-code";
import { MoreProjects } from "./more-projects";

export function Projects() {
  const { navibite, raven, yeona, totp } = projects;
  return (
    <section id="projects" className="sec">
      <svg
        className="rib rib-projects"
        data-stage="grow"
        width="1440"
        height="2200"
        viewBox="0 0 1440 2200"
        aria-hidden="true"
      >
        <Tube d="M2400 60H1290A170 170 0 0 0 1120 230V2150" width={89.6} rim={0.55} />
      </svg>
      <svg
        className="rib rib-writing"
        data-stage="grow"
        width="1440"
        height="300"
        viewBox="0 0 1440 300"
        aria-hidden="true"
      >
        <Tube d="M1120 -220V60A170 170 0 0 1 950 230H-1000" width={89.6} rim={0.55} />
      </svg>
      <div className="wrap relative">
        <h2 className="h2">Things I’ve built and helped build</h2>

        <article className="gl split reveal mt-10 desk:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="relative min-h-[clamp(300px,40vw,580px)] overflow-hidden rounded-[28px] bg-[#C5CDD2]">
            <StreetMap />
            <div className="gl absolute bottom-5 left-5 rounded-3xl px-[22px] py-4">
              <p className="text-xl leading-[1.3] font-semibold">Mohinga</p>
              <p className="text-base">Street food</p>
            </div>
          </div>
          <div className="copy">
            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
              <h3 className="h3 text-[44px]">{navibite.name}</h3>
              <p className="text-base">{navibite.when}</p>
            </div>
            <p className="text-pretty">{navibite.body}</p>
            <ul className="feat">
              {navibite.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className="text-base text-sub">{navibite.stack}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              <a className="btn dark" href={navibite.appUrl}>
                Get the app
              </a>
              <a className="btn ghost" href={navibite.siteUrl}>
                Visit the website
              </a>
            </div>
          </div>
        </article>

        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-6">
          {[
            { ...raven, art: <GroupChat /> },
            { ...yeona, art: <MakeupPans /> },
          ].map(({ name, when, body, stack, url, linkLabel, art }) => (
            <article
              key={name}
              className="gl card reveal flex flex-col gap-3.5 desk:pt-[34px] desk:pb-8"
            >
              {art}
              <div className="flex items-baseline justify-between gap-5">
                <h3 className="h3 small">{name}</h3>
                <p className="text-base">{when}</p>
              </div>
              <p className="text-pretty">{body}</p>
              <p className="text-base text-sub">{stack}</p>
              <a className="btn ghost mt-auto self-start" href={url}>
                {linkLabel}
              </a>
            </article>
          ))}
        </div>

        <article className="glass-dark card reveal mt-10 grid items-start gap-x-[72px] gap-y-10 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] desk:px-14 desk:py-[52px]">
          <div className="flex flex-col gap-[18px]">
            <h3 className="text-[clamp(28px,2.9vw,40px)] leading-[1.12] font-semibold tracking-[-0.035em] wrap-anywhere">
              {totp.name}
            </h3>
            <p className="text-pretty text-[#D9E0E4]">{totp.body}</p>
            <ul className="feat text-[#D9E0E4]">
              {totp.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-1.5">
              <CopyInstall command={totp.install} />
              <a className="btn border border-[#7C888F] text-white" href={totp.url}>
                View on GitHub
              </a>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <LiveCode />
            <pre
              tabIndex={0}
              aria-label="Usage example"
              className="overflow-x-auto rounded-3xl bg-white/[.07] px-[26px] py-[22px] font-mono text-sm leading-[1.75] text-[#EEF2F4] [color-scheme:dark] [scrollbar-width:thin]"
            >
              <code>{totp.usage}</code>
            </pre>
          </div>
        </article>

        <MoreProjects />
      </div>
    </section>
  );
}
