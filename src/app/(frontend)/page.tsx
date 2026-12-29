import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { Wholix } from "@/components/home/wholix";
import { Writing } from "@/components/home/writing";
import { JsonLd } from "@/components/json-ld";
import { BigFooter } from "@/components/site-footer";
import jobs from "@/content/experience.json";
import site from "@/content/site.json";
import skills from "@/content/skills.json";

// Also keeps the experience timeline's "now" current.
export const revalidate = 600;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/",
    title: site.title,
    description: site.description,
  },
};

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.jobTitle,
  description: site.description,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Bangkok", addressCountry: "TH" },
  sameAs: site.socials.map(({ url }) => url),
  knowsAbout: skills.flatMap(({ tools }) => tools),
  worksFor: jobs
    .filter((job) => !job.end)
    .map(({ company, url }) => ({ "@type": "Organization", name: company, url })),
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { "@id": person["@id"] },
};

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@graph": [person, website] }} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Wholix />
        <Skills />
        <Projects />
        <Writing />
        <Contact />
      </main>
      <BigFooter />
    </>
  );
}
