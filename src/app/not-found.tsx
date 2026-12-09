import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-lime">
        404 / Missing page
      </p>
      <h1 className="mt-4 max-w-lg font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
        This page is not on the shelf.
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
        The link may be old, or the chapter has not been written yet. The shelf
        is still being built.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-sm bg-lime px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper"
      >
        Back to the start
      </Link>
    </main>
  );
}
