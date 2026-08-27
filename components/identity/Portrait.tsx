import Image from "next/image";
import { site } from "@/content/site";

type PortraitSize = "nav" | "hero" | "contact";

const sizes: Record<PortraitSize, { className: string; sizes: string; priority?: boolean }> = {
  nav: { className: "portrait portrait-nav", sizes: "36px", priority: true },
  hero: { className: "portrait portrait-hero", sizes: "88px", priority: true },
  contact: { className: "portrait portrait-contact", sizes: "168px" },
};

export function Portrait({ size }: { size: PortraitSize }) {
  const option = sizes[size];
  return (
    <Image
      src={site.portrait.src}
      alt={site.portrait.alt}
      width={site.portrait.width}
      height={site.portrait.height}
      className={option.className}
      sizes={option.sizes}
      priority={option.priority}
      unoptimized
    />
  );
}
