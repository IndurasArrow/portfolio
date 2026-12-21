import { services } from "@/content/services";
import { renderPageImage } from "@/lib/og";

export const alt = "A service offered by Divyansh Maewal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = services.find((item) => item.id === id);
  return renderPageImage(size, {
    kicker: "Work with me",
    title: service?.name ?? "Work with me",
    note: service?.description,
  });
}
