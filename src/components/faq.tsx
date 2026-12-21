import type { Question } from "@/content/services";

/**
 * Questions with their answers, all of them open: nothing here has to be
 * expanded to be read, by a visitor or by a search engine.
 */
export function Faq({
  items,
  as: Heading = "h3",
}: {
  items: readonly Question[];
  as?: "h2" | "h3";
}) {
  return (
    <ul className="border-t">
      {items.map((item) => (
        <li
          key={item.q}
          className="grid gap-x-10 gap-y-3 border-b py-7 lg:grid-cols-12 lg:items-baseline"
        >
          <Heading className="text-xl font-medium text-foreground lg:col-span-5">
            {item.q}
          </Heading>
          <p className="max-w-2xl lg:col-span-7">{item.a}</p>
        </li>
      ))}
    </ul>
  );
}
