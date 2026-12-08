import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-5 pt-32 text-center">
      <div className="w-full min-w-0">
        <p className="font-display text-[24vw] font-bold leading-none text-outline md:text-[16rem]">404</p>
        <p className="mt-4 font-display text-2xl font-bold sm:text-3xl">This page took a wrong turn.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-paper px-8 py-4 font-semibold text-ink">
          Back home →
        </Link>
      </div>
    </section>
  );
}
