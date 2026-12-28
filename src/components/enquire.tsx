import { ArrowRightIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { CopyEmail } from "./copy-email";
import { enquiryHref } from "@/content/engage";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The way from reading to writing: a line and the action that goes with it.
 * `about` puts what the visitor was looking at in the email's subject, so an
 * enquiry arrives already saying what prompted it. The address can be copied
 * as well, for a visitor whose browser has no mail program to open.
 */
export function Enquire({
  line = "Have something like this in mind?",
  about,
  className,
}: {
  line?: string;
  about?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y py-6",
        className,
      )}
    >
      <p className="text-xl text-foreground md:text-2xl">{line}</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild className="tap gap-2">
          <a href={enquiryHref(site.email, about)}>
            Write to me about it
            <ArrowRightIcon />
          </a>
        </Button>
        <CopyEmail email={site.email} />
      </div>
    </div>
  );
}
