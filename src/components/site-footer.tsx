import site from "@/content/site.json";

/** The last row of the dark strip. Render inside `.strip .in`. */
export function FooterRow({ tall = false }) {
  return (
    <footer
      className={`flex flex-wrap items-center justify-between gap-2 px-(--pad) py-[22px] desk:py-0 ${tall ? "desk:min-h-[120px]" : "min-h-[132px] desk:min-h-[88px]"}`}
    >
      <p>{site.footer}</p>
      <ul className="flex flex-wrap gap-x-[22px] desk:gap-x-7">
        {site.socials.map(({ name, url }) => (
          <li key={name}>
            <a className="under" href={url} rel="me">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

export function SiteFooter() {
  return (
    <div className="strip">
      <div className="in">
        <FooterRow tall />
      </div>
    </div>
  );
}
