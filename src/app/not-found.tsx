import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="font-display text-7xl font-semibold text-lime sm:text-8xl md:text-[12rem]">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold">This page drifted off into the void.</h1>
        <p className="mt-3 text-paper/60">Let&apos;s get you back to something useful.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-paper">
          Back home
        </Link>
      </div>
    </main>
  );
}