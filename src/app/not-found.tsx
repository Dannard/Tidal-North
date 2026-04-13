import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center gap-4 px-5 py-16 md:px-10">
      <p className="text-xs uppercase tracking-[0.15em] text-seafoam">Not Found</p>
      <h1 className="font-display text-6xl uppercase leading-[0.92]">This page has drifted off course.</h1>
      <p className="max-w-xl text-sm text-white/70">
        The route does not exist, or the content has moved. Use the links below to continue browsing.
      </p>
      <div className="mt-3 flex gap-3">
        <Link href="/" className="bg-seafoam px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
          Back Home
        </Link>
        <Link href="/shop" className="border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em]">
          Shop
        </Link>
      </div>
    </div>
  );
}
