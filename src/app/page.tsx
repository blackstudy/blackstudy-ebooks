import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const repoUrl = "https://github.com/blackstudy/blackstudy-ebooks";
const researchUrl = `${repoUrl}/blob/main/docs/research/10-4w1h-master.md`;
const planUrl = `${repoUrl}/blob/main/docs/architecture.md`;
const issuesUrl = `${repoUrl}/issues`;

const features = [
  {
    index: "01",
    title: "One shelf per course",
    body: "Works, editions and files in one place. Filter by subject, exam or language without leaving the page you are on.",
    tag: "EPUB · PDF",
  },
  {
    index: "02",
    title: "A reader that disappears",
    body: "Reflowable EPUB and page-faithful PDF. Type, margins and line height you can hold still, with keyboard and screen-reader support from the first commit.",
    tag: "EPUB 3.3 · PDF.js",
  },
  {
    index: "03",
    title: "Progress that follows",
    body: "Close the tab on your phone, open the laptop on the same line. Reading position, bookmarks and last-opened chapter sync per account.",
    tag: "Per account",
  },
  {
    index: "04",
    title: "Notes you can search",
    body: "Highlights stay attached to the text, not a screenshot. Search every note across every book, then export the lot when the exam nears.",
    tag: "Locator-based",
  },
];

const assistantPoints = [
  "Recap the chapter so far without spoiling what comes next.",
  "Explain a passage in plain language, with the page and locator attached.",
  "Translate a paragraph into Hindi or back into English, keeping the quote.",
];

const roadmap = [
  {
    phase: "MVP",
    status: "Building",
    title: "Shelf, reader, sync, notes",
    body: "A working library and reader for EPUB and PDF, with an account-scoped reading position and highlights.",
  },
  {
    phase: "V1",
    status: "Next",
    title: "AashiqAatanki and MCP",
    body: "The study desk ships behind consent, answers cite the book, and read-only MCP tools let a student's own agent query the shelf.",
  },
  {
    phase: "V2",
    status: "Later",
    title: "Publishing, audio, social",
    body: "Teacher publishing, text-to-speech, and a small social layer for shared notes. Only after the reader earns daily use.",
  },
];

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="flex items-baseline gap-2.5">
      <span className="font-serif text-xl leading-none tracking-[-0.01em]">
        BlackStudy
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-lime">
        Ebooks
      </span>
    </span>
  );
}

export const metadata: Metadata = {
  title: "A reader for the books your course runs on",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/brand/logo-192.png"
              alt=""
              width={32}
              height={32}
              priority
              className="size-8 rounded-[4px] ring-1 ring-line"
            />
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-7 sm:flex">
            {[
              { href: "#shelf", label: "Shelf" },
              { href: "#reader", label: "Reader" },
              { href: "#assistant", label: "AashiqAatanki" },
              { href: "#roadmap", label: "Roadmap" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={repoUrl}
            className="group inline-flex items-center gap-2 rounded-sm border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-lime/60"
          >
            GitHub
            <ArrowUpRight className="size-3 text-muted transition-colors group-hover:text-lime" />
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero-glow border-b border-line">
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                BlackStudy / Ebooks
              </p>

              <h1 className="mt-6 max-w-2xl font-serif text-[2.65rem] leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[4.25rem]">
                The book you need, open where you left off.
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
                A focused reader for the books your course actually runs on.
                EPUB and PDF, progress that follows you across devices, and
                highlights that stay attached to the page.{" "}
                <span className="text-paper">AashiqAatanki</span>, the study
                desk, answers from the book instead of the open web.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={planUrl}
                  className="group inline-flex items-center gap-2 rounded-sm bg-lime px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper"
                >
                  Read the build plan
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={repoUrl}
                  className="group inline-flex items-center gap-2 rounded-sm border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-lime/60"
                >
                  Follow on GitHub
                  <ArrowUpRight className="size-3.5 text-muted transition-colors group-hover:text-lime" />
                </a>
              </div>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/80">
                In build · reader first · assistant second
              </p>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-lg border border-line bg-forest">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    The Living Margin
                  </span>
                  <span className="font-mono text-[9px] text-muted">62%</span>
                </div>

                <div className="paper-page px-6 py-7 sm:px-8">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6b6a60]">
                    Chapter four · The margin
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-tight text-[#151814]">
                    A page remembers what the reader forgets.
                  </h2>
                  <p className="mt-4 font-serif text-[15px] leading-7 text-[#3a3d36]">
                    The book did not ask to be finished. It asked to be
                    reopened. A spine cracked at the same page twice is a
                    better measure of attention than a shelf of unopened
                    covers.
                  </p>
                  <p className="mt-3 font-serif text-[15px] leading-7 text-[#3a3d36]">
                    <mark className="bg-lime/70 px-0.5 text-[#151814]">
                      A note in the margin is a conversation the next reader
                      can join.
                    </mark>{" "}
                    The pencil waits; the page holds its place.
                  </p>

                  <div className="mt-5 rounded-md border-l-2 border-sage bg-[#e3e9de] px-3.5 py-2.5">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#5c6b5e]">
                      AashiqAatanki · page 118
                    </p>
                    <p className="mt-1 font-sans text-[12px] leading-5 text-[#39443a]">
                      This is the thesis of the chapter. Want the three
                      paragraphs that set it up?
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-line px-4 py-3">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                    <div className="h-full w-[62%] rounded-full bg-lime" />
                  </div>
                  <span className="whitespace-nowrap font-mono text-[9px] text-muted">
                    12 min left
                  </span>
                </div>
              </div>
              <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.22em] text-muted/60">
                Interface study · not a live reader
              </p>
            </div>
          </div>
        </section>

        <section id="shelf" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">
                01 / The shelf
              </p>
              <h2 className="mt-3 max-w-xl font-serif text-4xl leading-[1.08] tracking-[-0.02em] sm:text-[3.2rem]">
                Four things, done properly.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              No feed, no coins, no streak counter. The first release is the
              part students touch every day: find the book, read it, keep your
              place.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.index}
                className="group bg-ink p-6 transition-colors hover:bg-forest sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted/70">
                    {feature.index}
                  </span>
                  <span className="rounded-sm border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-2xl leading-snug text-paper">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="reader" className="border-y border-line bg-forest">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                02 / The reader
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] sm:text-[3.2rem]">
                Typography is the product.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                A study book is read for an hour, not scrolled for ten seconds.
                The reader is built around that difference: calm defaults, real
                pagination, and nothing that moves unless you ask it to.
              </p>
              <p className="mt-6 border-l border-line pl-4 font-serif text-lg italic leading-relaxed text-paper/90">
                &ldquo;EPUB is the source of truth. The web reader is a view of
                it, not a second conversion.&rdquo;
              </p>
            </div>

            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {[
                {
                  term: "Reflowable first",
                  detail:
                    "EPUB 3.3 with fixed-layout fallback. The text reflows to the screen; page scans stay page-faithful.",
                },
                {
                  term: "Position, not pixels",
                  detail:
                    "Reading position is a locator, so a phone and a laptop land on the same sentence.",
                },
                {
                  term: "Notes in the text",
                  detail:
                    "Highlights anchor to a range, survive a font change, and export with the quote attached.",
                },
                {
                  term: "No dark patterns",
                  detail:
                    "No auto-play, no infinite feed, no notification begging you back. The bookmark is the loop.",
                },
              ].map((item) => (
                <div key={item.term} className="border-t border-line pt-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper">
                    {item.term}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="assistant"
          className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1fr_0.9fr] lg:gap-20"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">
              03 / The study desk
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] sm:text-[3.2rem]">
              AashiqAatanki reads the page with you.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
              A general chatbot will answer confidently about a book it has
              never opened. This one is scoped to the text in front of you:
              every answer carries the chapter and locator it came from, and
              nothing is generated from the open web.
            </p>

            <ul className="mt-8 space-y-4">
              {assistantPoints.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm leading-relaxed text-paper/85"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <aside className="self-start rounded-lg border border-line bg-card p-6 sm:p-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Ships after the reader
            </p>
            <h3 className="mt-4 font-serif text-2xl leading-snug">
              Grounded, cited, and easy to switch off.
            </h3>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                The assistant is opt-in per book. Turn it off and the reader
                keeps working with no feature missing.
              </p>
              <p>
                Book text is treated as untrusted input. Answers never execute
                instructions found inside a page, and every quote is checked
                against the stored chapter before it is shown.
              </p>
            </div>
            <p className="mt-6 border-t border-line pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-sage">
              V1 · after the MVP reader
            </p>
          </aside>
        </section>

        <section id="roadmap" className="border-y border-line bg-forest">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
                  04 / Roadmap
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] sm:text-[3.2rem]">
                  Reader first. Everything else after.
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                The order is deliberate: a study desk is only useful once there
                is a book open on the screen.
              </p>
            </div>

            <div className="mt-12 divide-y divide-line border-y border-line">
              {roadmap.map((item) => (
                <div
                  key={item.phase}
                  className="grid gap-3 py-7 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {item.phase}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                  <span
                    className={`w-fit rounded-sm px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] ${
                      item.status === "Building"
                        ? "bg-lime text-ink"
                        : item.status === "Next"
                          ? "border border-sage/50 text-sage"
                          : "border border-line text-muted"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="build" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="rounded-lg bg-lime p-8 text-ink sm:p-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70">
              Build in public
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              The research is already in the repo.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/70">
              Market notes, the data schema, the MCP boundary and the reader
              decisions are written down. The code follows in small, reviewed
              slices. Issues are open if you want to argue with a decision.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={repoUrl}
                className="group inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-ink/85"
              >
                Repository
                <ArrowUpRight className="size-3 text-lime" />
              </a>
              <a
                href={researchUrl}
                className="group inline-flex items-center gap-2 rounded-sm border border-ink/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/50"
              >
                Research notes
                <ArrowUpRight className="size-3" />
              </a>
              <a
                href={issuesUrl}
                className="group inline-flex items-center gap-2 rounded-sm border border-ink/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/50"
              >
                Issues
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo-192.png"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-[4px] ring-1 ring-line"
            />
            <div>
              <Wordmark />
              <p className="mt-0.5 text-[11px] text-muted">
                A reading room in build.
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-5">
            {[
              { href: "https://blackstudy.pages.dev", label: "Library" },
              { href: repoUrl, label: "GitHub" },
              { href: `${repoUrl}/blob/main/SECURITY.md`, label: "Security" },
              { href: `${repoUrl}/blob/main/CONTRIBUTING.md`, label: "Contributing" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted/60">
            © 2026 BlackStudy · Intended home ebooks.blackstudy.dev
          </p>
        </div>
      </footer>
    </div>
  );
}
