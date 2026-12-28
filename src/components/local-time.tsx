"use client";

import { useSyncExternalStore } from "react";

/**
 * The time where I am, to the minute: a visitor deciding when to write can
 * see whether it is the middle of my night. The server has no "now", so the
 * page arrives with the digits empty and they are filled in once it is
 * running. Until then CSS draws "--:--" in their place: it is seen, but it is
 * not in the page's text, where a search engine or an AI assistant would
 * read it as something left unfinished.
 */
const tick = (listener: () => void) => {
  const timer = window.setInterval(listener, 15000);
  return () => window.clearInterval(timer);
};

export function LocalTime({
  zone,
  label,
  place,
}: {
  /** IANA name, such as "Asia/Kolkata". */
  zone: string;
  /** Short name shown after the time, such as "IST". */
  label: string;
  place: string;
}) {
  const time = useSyncExternalStore(
    tick,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: zone,
      }).format(new Date()),
    () => "",
  );
  return (
    // `local-time`: without JavaScript the placeholder would never be filled
    // in, so it is not shown at all there (see the layout's <noscript>).
    <span className="local-time whitespace-nowrap tabular-nums">
      {time && <span className="sr-only">Local time in {place}: </span>}
      <span className="local-time-digits" data-empty="--:--">
        {time}
      </span>{" "}
      {label}
    </span>
  );
}
