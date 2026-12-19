import Button from "./Button";
import Picture from "./Picture";

export default function Hero() {
  return (
    <section className="mx-auto mt-8 grid w-full max-w-[1190px] gap-8 pl-6 md:mt-12 md:grid-cols-[1fr_322px] md:items-center md:gap-10 md:pl-10 lg:mt-[89px] lg:grid-cols-[1fr_540px] lg:px-10">
      <div className="pr-6 md:pr-0">
        <h1 className="text-[32px] leading-none font-black uppercase md:text-4xl lg:text-5xl">
          Typemaster
          <br />
          keyboard
        </h1>
        <p className="mt-6 max-w-[330px] text-slate-blue">
          Improve your productivity and gaming without breaking the bank.
          Upgrade to a high quality mechanical typing experience.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-10 lg:gap-x-10">
          <Button>Pre-order now</Button>
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-slate-blue">
            Release on 6/27
          </span>
        </div>
      </div>

      <div className="relative isolate">
        <img
          src="/images/pattern-square.svg"
          alt=""
          aria-hidden="true"
          width={255}
          height={240}
          className="absolute top-0 left-[calc(100%+30px)] -z-10 hidden h-60 w-[255px] max-w-none lg:block"
        />
        <Picture
          name="image-keyboard"
          alt="Typemaster mechanical keyboard with an orange escape key"
          width={744}
          height={662}
          fetchPriority="high"
          className="block h-auto w-full rounded-l-xl lg:rounded-xl"
        />
      </div>
    </section>
  );
}
