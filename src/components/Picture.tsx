import type { ImgHTMLAttributes } from "react";

interface PictureProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt"> {
  /** File name without size suffix, e.g. "image-keyboard". */
  name: string;
  alt: string;
  /** Intrinsic size of the mobile file (used to reserve space). */
  width: number;
  height: number;
}

/** Serves the mobile, tablet or desktop file depending on viewport width. */
export default function Picture({ name, alt, ...img }: PictureProps) {
  const src = `/images/${name}`;
  return (
    <picture className="contents">
      <source media="(min-width: 1024px)" srcSet={`${src}.jpg`} />
      <source media="(min-width: 768px)" srcSet={`${src}-tablet.jpg`} />
      <img src={`${src}-mobile.jpg`} alt={alt} decoding="async" {...img} />
    </picture>
  );
}
