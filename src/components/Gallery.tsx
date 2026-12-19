import Picture from "./Picture";

export default function Gallery() {
  return (
    <section className="mx-auto mt-8 max-w-[1190px] lg:grid lg:grid-cols-[730px_259px] lg:items-center lg:justify-between lg:px-10">
      <div className="relative isolate grid h-[193px] grid-cols-[110px_1fr] gap-5 pr-6 md:h-[317px] md:grid-cols-[216px_1fr] md:gap-6 md:px-10 lg:h-[478px] lg:grid-cols-[253px_445px] lg:gap-8 lg:p-0">
        <img
          src="/images/pattern-square.svg"
          alt=""
          aria-hidden="true"
          width={255}
          height={240}
          loading="lazy"
          className="absolute right-[calc(100%+33px)] -bottom-1 -z-10 hidden h-60 w-[255px] max-w-none lg:block"
        />
        <div className="isolate overflow-hidden rounded-r-xl bg-brand md:rounded-xl">
          <Picture
            name="image-phone-and-keyboard"
            alt="Keyboard next to a phone"
            width={258}
            height={386}
            loading="lazy"
            className="h-full w-full object-cover mix-blend-multiply"
          />
        </div>
        <Picture
          name="image-glass-and-keyboard"
          alt="Keyboard on a desk with a glass of water and a laptop"
          width={440}
          height={386}
          loading="lazy"
          className="h-full w-full rounded-xl object-cover"
        />
      </div>

      <div className="px-6 pt-8 text-center md:grid md:grid-cols-[270px_1fr] md:gap-x-10 md:px-10 md:pt-10 md:text-left lg:block lg:p-0">
        <h2 className="text-2xl leading-[1.1] font-black uppercase">
          Mechanical
          <br />
          wireless
          <br />
          keyboard
        </h2>
        <p className="mt-4 text-slate-blue md:mt-0 lg:mt-4">
          The Typemaster keyboard boasts top-notch build and practical design.
          It offers a wide variety of switches and sleek keycaps, along with
          reliable wireless connectivity.
        </p>
      </div>
    </section>
  );
}
