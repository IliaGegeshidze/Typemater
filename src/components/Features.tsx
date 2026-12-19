import { features } from "../data";
import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
    <section className="mx-auto mt-24 grid max-w-[1190px] gap-12 px-6 md:mt-[140px] md:grid-cols-2 md:gap-x-8 md:px-10 lg:mt-[172px] lg:grid-cols-4 lg:gap-x-[30px]">
      {features.map(({ id, title, text, icon }) => (
        <FeatureCard key={id} title={title} text={text} icon={icon} />
      ))}
    </section>
  );
}
