import Button from "./Button";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1190px] items-center justify-between px-6 pt-8 md:px-10 md:pt-10 lg:pt-16">
      <img src="/images/logo.svg" alt="Typemaster" width={40} height={40} />
      <Button variant="secondary">Pre-order now</Button>
    </header>
  );
}
