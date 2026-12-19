import type { Feature } from "../types";

type FeatureCardProps = Omit<Feature, "id">;

export default function FeatureCard({ title, text, icon }: FeatureCardProps) {
  return (
    <article className="flex flex-col items-center text-center md:items-start md:text-left">
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand">
        <img src={icon} alt="" loading="lazy" />
      </span>
      <h3 className="mt-6 leading-tight font-black whitespace-pre-line uppercase">
        {title}
      </h3>
      <p className="mt-4 text-slate-blue">{text}</p>
    </article>
  );
}
