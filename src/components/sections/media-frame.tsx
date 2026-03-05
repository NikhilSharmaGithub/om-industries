import Image from "next/image";

import { cn } from "@/lib/utils";

type MediaFrameProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  size?: "landscape" | "portrait" | "wide";
  reveal?: boolean;
};

const sizeClasses = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
} as const;

export function MediaFrame({ src, alt, className, priority = false, size = "landscape", reveal = true }: MediaFrameProps) {
  return (
    <div
      data-reveal={reveal ? "" : undefined}
      className={cn("group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)]", sizeClasses[size], className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition duration-500 group-hover:scale-105"
        priority={priority}
      />
      <div className="pointer-events-none absolute inset-0 striped-overlay" />
    </div>
  );
}
