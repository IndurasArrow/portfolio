import Link from "next/link";
import { enquiryHref } from "@/content/engage";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Elsewhere } from "./elsewhere";

const link =
  "tap inline-flex items-center py-2 transition-colors hover:text-foreground";
// Short words ("CV") are widened to a finger's width on touch screens; the
// word sits in the middle of that, so the row stays evenly spaced.
const contact = `${link} justify-center px-1`;

/** "December 2026", from the day the content last changed. */
const updated = new Date(`${site.modified}T00:00:00Z`).toLocaleDateString(
  "en-GB",
  { month: "long", year: "numeric", timeZone: "UTC" },
);

/**
 * The foot of every page. A visitor who lands on a service or a case study
 * from a search has the rest of the site within reach from here: every
 * service, the work, and the ways to get in touch.
 */
export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="mx-auto w-11/12 max-w-7xl text-xs text-muted-foreground"
    >
      {/* A service page ends with the list of the other services already. */}
      <Elsewhere than="/services/">
        <nav
          aria-label="Services and work"
          className="flex flex-col gap-x-10 border-t py-4 sm:flex-row sm:items-baseline"
        >
          <p className="shrink-0 py-2 text-foreground">Work with me</p>
          {/* Set as a line of text, so that where the links take two lines
              the lines are balanced and none is left with a single link. */}
          <ul className="text-balance">
            {services.map((service) => (
              <li key={service.id} className="mr-6 inline-block">
                <Link href={`/services/${service.id}`} className={link}>
                  {service.name}
                </Link>
              </li>
            ))}
            <li className="inline-block">
              <Link href="/#work" className={link}>
                All work
              </Link>
            </li>
          </ul>
        </nav>
      </Elsewhere>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t py-4">
        {/* One line where there is room; on the narrowest phones two, with
            no separator left hanging at the end of the first. */}
        <p className="flex flex-col min-[375px]:flex-row">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span
            aria-hidden="true"
            className="mx-2 hidden opacity-40 min-[375px]:inline"
          >
            /
          </span>
          <span>
            Updated <time dateTime={site.modified}>{updated}</time>
          </span>
        </p>
        <nav aria-label="Contact and links">
          <ul className="-mx-1 flex flex-wrap items-center gap-x-4 sm:gap-x-6">
            <li>
              <a href={enquiryHref(site.email)} className={contact}>
                Email
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer me"
                className={contact}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer me"
                className={contact}
              >
                GitHub
              </a>
            </li>
            <li>
              <a href={site.cv} download className={contact}>
                CV
              </a>
            </li>
            <li>
              <a href="#top" className={contact}>
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
