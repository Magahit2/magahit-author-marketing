import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Mail, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { Cta, Container } from "@/components/site/primitives";
import heroDesk from "@/assets/hero-desk.jpg";
import library from "@/assets/library.jpg";
import manuscript from "@/assets/manuscript.jpg";
import { BLOG_POSTS, BRAND } from "@/content/site";
import article from "@/content/author-community.md?raw";

const PAGE_TITLE =
  "Beyond the Bestseller: How to Build a 20,000–50,000 Loyal Reader Community That Fuels Every Book You Publish";
const DESCRIPTION =
  "Discover how to build an author brand, attract readers who genuinely love your genre, develop a thriving reader community, and create a long-term audience that supports your current and future books.";
const CANONICAL =
  "https://magahit-author-marketing.lovable.app/how-to-build-an-author-community";

const ACQUISITION_STAGES = [
  "Discovery",
  "Author Brand",
  "Website",
  "Email Subscription",
  "Reader Community",
  "Reader Loyalty",
  "Book Purchases",
] as const;

const LOYALTY_STAGES = [
  "Discovery",
  "Connection",
  "Subscription",
  "Community",
  "First Purchase",
  "Loyalty",
  "Advocacy",
] as const;

const GROWTH_STAGES = [
  "Foundation",
  "500 Readers",
  "1K–5K",
  "5K–10K",
  "10K–20K",
  "20K–50K",
] as const;

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const CONTENTS = article
  .split(/\r?\n/)
  .map((rawLine) => rawLine.trim())
  .flatMap((line) => {
    const heading = line.match(/^#\s+(.+)$/);
    const title = heading?.[1];
    if (!title || title === PAGE_TITLE) return [];
    return [{ id: slugifyHeading(title), title }];
  });

const READING_MINUTES = Math.max(1, Math.ceil(article.trim().split(/\s+/).length / 220));

function inlineContent(text: string): ReactNode[] {
  const token = /(\*\*.+?\*\*|\*.+?\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)>]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
  const pieces = text.split(token).filter(Boolean);

  return pieces.map((piece, index) => {
    if (piece.startsWith("**") && piece.endsWith("**")) {
      return <strong key={index}>{piece.slice(2, -2)}</strong>;
    }
    if (piece.startsWith("*") && piece.endsWith("*")) {
      return <em key={index}>{piece.slice(1, -1)}</em>;
    }

    const markdownLink = piece.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (markdownLink) {
      const label = markdownLink[1] ?? "";
      const href = markdownLink[2] ?? "";
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-editorial-burgundy underline decoration-editorial-gold underline-offset-4 hover:decoration-editorial-burgundy"
        >
          {label}
        </a>
      );
    }

    const punctuation = piece.match(/[.,!?;:]+$/)?.[0] ?? "";
    const linkedText = punctuation ? piece.slice(0, -punctuation.length) : piece;
    if (/^https?:\/\//i.test(linkedText)) {
      return (
        <span key={index}>
          <a
            href={linkedText}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-editorial-burgundy underline decoration-editorial-gold underline-offset-4 hover:decoration-editorial-burgundy"
          >
            {linkedText}
          </a>
          {punctuation}
        </span>
      );
    }
    if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(linkedText)) {
      return (
        <span key={index}>
          <a
            href={`mailto:${linkedText}`}
            className="break-all text-editorial-burgundy underline decoration-editorial-gold underline-offset-4 hover:decoration-editorial-burgundy"
          >
            {linkedText}
          </a>
          {punctuation}
        </span>
      );
    }
    return <span key={index}>{piece}</span>;
  });
}

function parseTableRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function FigureFrame({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-9 border-y border-editorial-gold/70 bg-editorial-cream/60 px-4 py-6 sm:px-7 sm:py-8">
      <figcaption className="mb-6 font-sans text-xs font-semibold uppercase text-editorial-burgundy sm:text-sm">
        {title}
      </figcaption>
      {children}
    </figure>
  );
}

function ReaderAcquisitionFunnel() {
  return (
    <FigureFrame title="The Reader Acquisition Funnel">
      <ol
        aria-label="Reader acquisition stages, from discovery to book purchases"
        className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-4"
      >
        {ACQUISITION_STAGES.map((stage, index) => (
          <li key={stage} className="min-w-0 border-t border-editorial-gold/70 pt-3">
            <p className="font-sans text-xs font-semibold text-editorial-burgundy">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 break-words font-serif text-base leading-snug text-editorial-charcoal">
              {stage}
            </p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

function ReaderLoyaltyJourney() {
  return (
    <FigureFrame title="The Reader Loyalty Journey">
      <ol
        aria-label="Reader loyalty stages, from discovery to advocacy"
        className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-4"
      >
        {LOYALTY_STAGES.map((stage, index) => (
          <li key={stage} className="flex min-w-0 items-start gap-3 border-l-2 border-editorial-burgundy/35 py-1 pl-3">
            <span className="font-sans text-xs font-semibold text-editorial-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="break-words font-serif text-base leading-snug text-editorial-charcoal">
              {stage}
            </span>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

function CommunityGrowthRoadmap() {
  return (
    <FigureFrame title="The 20K–50K Community Growth Roadmap">
      <ol
        aria-label="Community growth milestones from foundation to 20,000–50,000 readers"
        className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {GROWTH_STAGES.map((stage, index) => (
          <li key={stage} className="min-w-0 border-b-2 border-editorial-gold/70 pb-3">
            <p className="font-sans text-xs font-semibold text-editorial-burgundy">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-3 break-words font-serif text-base leading-snug text-editorial-charcoal">
              {stage}
            </p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

function ArticleBody() {
  const lines = article.split(/\r?\n/);
  const titleIndex = lines.findIndex((line) => line.trim() === `# ${PAGE_TITLE}`);
  if (titleIndex >= 0) lines.splice(titleIndex, 1);
  const descriptionIndex = lines.findIndex(
    (line) => line.trim().replace(/^\*\*|\*\*$/g, "") === DESCRIPTION,
  );
  if (descriptionIndex >= 0) lines.splice(descriptionIndex, 1);

  const output: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index]?.trim() ?? "";
    if (!line) {
      index += 1;
      continue;
    }

    if (line === "---") {
      output.push(
        <hr key={`rule-${index}`} className="my-10 border-0 border-t border-editorial-gold/70" />,
      );
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1]?.length ?? 1;
      const text = heading[2] ?? "";
      const id = slugifyHeading(text);

      if (level === 1) {
        const numberedTitle = text.match(/^(\d+\.)\s+(.+)$/);
        output.push(
          <h2
            key={index}
            id={id}
            className="mt-16 scroll-mt-24 border-b border-editorial-gold/60 pb-5 font-serif text-3xl leading-tight text-editorial-charcoal sm:text-4xl"
          >
            {numberedTitle ? (
              <>
                <span className="mr-2 font-sans text-editorial-burgundy">{numberedTitle[1]}</span>
                {inlineContent(numberedTitle[2] ?? "")}
              </>
            ) : (
              inlineContent(text)
            )}
          </h2>,
        );
        if (text.startsWith("6. Attract the Right Readers")) {
          output.push(<ReaderAcquisitionFunnel key={`funnel-${id}`} />);
        }
        if (text.startsWith("11. The 20K–50K Loyal Reader Community Growth Roadmap")) {
          output.push(<CommunityGrowthRoadmap key={`roadmap-${id}`} />);
        }
      } else if (level === 2) {
        output.push(
          <h3
            key={index}
            id={id}
            className="mb-0 mt-12 scroll-mt-24 font-serif text-2xl leading-snug text-editorial-charcoal sm:text-3xl"
          >
            {inlineContent(text)}
          </h3>,
        );
        if (text.toLowerCase() === "the reader loyalty journey") {
          output.push(<ReaderLoyaltyJourney key={`loyalty-${id}`} />);
        }
      } else {
        output.push(
          <h4
            key={index}
            id={id}
            className="mb-0 mt-8 scroll-mt-24 font-serif text-xl leading-snug text-editorial-charcoal sm:text-2xl"
          >
            {inlineContent(text)}
          </h4>,
        );
      }
      index += 1;
      continue;
    }

    if (line.startsWith("|") && lines[index + 1]?.includes("---")) {
      const headers = parseTableRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index]?.trim().startsWith("|")) {
        rows.push(parseTableRow(lines[index] ?? ""));
        index += 1;
      }
      output.push(
        <div key={`table-${index}`} className="my-7 w-full overflow-x-auto border-y border-editorial-gold/70">
          <table className="w-full min-w-0 table-fixed border-collapse text-left text-sm">
            <thead className="bg-editorial-burgundy text-editorial-white">
              <tr>
                {headers.map((header, headerIndex) => (
                  <th key={`${header}-${headerIndex}`} className="break-words px-3 py-3 font-semibold sm:px-4">
                    {inlineContent(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-editorial-cream/60" : "bg-editorial-ivory"}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${rowIndex}-${cellIndex}`}
                      className="break-words border-b border-editorial-gold/35 px-3 py-3 align-top leading-relaxed text-editorial-muted sm:px-4"
                    >
                      {inlineContent(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const listMatch = line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const ordered = /^\d+\.$/.test(listMatch[2] ?? "");
      const items: string[] = [];
      while (index < lines.length) {
        const current = lines[index]?.trim() ?? "";
        const currentMatch = current.match(/^([-*]|\d+\.)\s+(.+)$/);
        if (!currentMatch || /^\d+\.$/.test(currentMatch[1] ?? "") !== ordered) break;
        items.push(currentMatch[2] ?? "");
        index += 1;
      }
      const List = ordered ? "ol" : "ul";
      output.push(
        <List
          key={`list-${index}`}
          className={`my-6 space-y-3 pl-6 text-base leading-relaxed text-editorial-muted ${ordered ? "list-decimal" : "list-disc"}`}
        >
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="pl-1">
              {inlineContent(item)}
            </li>
          ))}
        </List>,
      );
      continue;
    }

    const paragraphLines = [line];
    index += 1;
    while (index < lines.length && lines[index]?.trim()) {
      const next = lines[index]?.trim() ?? "";
      if (/^(#{1,6})\s+/.test(next) || next.startsWith("|") || /^(\s*)([-*]|\d+\.)\s+/.test(next)) break;
      paragraphLines.push(next);
      index += 1;
    }

    const paragraph = paragraphLines.join(" ");
    const emphasizedQuote = paragraph
      .replace(/^\*\*/, "")
      .replace(/\*\*$/, "");
    if (
      emphasizedQuote ===
      "Don't build an audience for just one book. Build a readership that wants to read every book you publish."
    ) {
      output.push(
        <blockquote
          key={`quote-${index}`}
          className="my-12 border-l-4 border-editorial-burgundy py-3 pl-6 font-serif text-2xl leading-relaxed text-editorial-burgundy sm:pl-9 sm:text-3xl"
        >
          {inlineContent(paragraph)}
        </blockquote>,
      );
    } else {
      output.push(
        <p key={`p-${index}`} className="my-5 text-base leading-[1.85] text-editorial-muted sm:text-lg">
          {inlineContent(paragraph)}
        </p>,
      );
    }
  }

  return <div className="min-w-0">{output}</div>;
}

function ArticleContents() {
  return (
    <ol className="mt-4 space-y-3 border-l border-editorial-gold/60 pl-4">
      {CONTENTS.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="block text-sm leading-relaxed text-editorial-muted hover:text-editorial-burgundy"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

const relatedBlogPosts = BLOG_POSTS.filter(
  (post) => post.slug === "how-to-build-an-author-brand" || post.slug === "how-authors-build-an-email-list",
);

export const Route = createFileRoute("/how-to-build-an-author-community")({
  head: () => ({
    meta: [
      { title: `${PAGE_TITLE} | Magahit Author Marketing` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${PAGE_TITLE} | Magahit Author Marketing` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: CANONICAL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${PAGE_TITLE} | Magahit Author Marketing` },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
  }),
  component: AuthorCommunityPage,
});

function AuthorCommunityPage() {
  return (
    <main className="bg-editorial-ivory text-editorial-charcoal">
      <section className="border-b border-editorial-gold/50 bg-editorial-ivory">
        <Container className="pb-10 pt-14 sm:pb-12 sm:pt-20">
          <div className="mx-auto max-w-5xl">
            <p className="font-sans text-xs font-semibold uppercase text-editorial-burgundy sm:text-sm">
              Author Community · Editorial Guide
            </p>
            <h1 className="mt-5 max-w-5xl font-serif text-4xl leading-[1.08] text-editorial-charcoal sm:text-5xl lg:text-6xl">
              {PAGE_TITLE}
            </h1>
            <p className="mt-6 max-w-4xl font-serif text-xl leading-relaxed text-editorial-muted sm:text-2xl">
              {DESCRIPTION}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-editorial-gold/50 pt-4 font-sans text-sm text-editorial-muted">
              <span className="font-semibold text-editorial-charcoal">Magahit Author Marketing</span>
              <span className="inline-flex items-center gap-2">
                <Clock3 aria-hidden="true" className="h-4 w-4 text-editorial-gold" />
                {READING_MINUTES} min read
              </span>
            </div>
          </div>
        </Container>
        <Container className="pb-10 sm:pb-12">
          <figure className="overflow-hidden border border-editorial-gold/40">
            <img
              src={heroDesk}
              alt="An open book resting on a dark wooden writing desk"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
          <div className="mt-8 h-px w-16 bg-editorial-gold" aria-hidden="true" />
        </Container>
      </section>

      <section className="bg-editorial-ivory py-10 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
            <aside className="hidden lg:block">
              <nav aria-label="Article contents" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-3">
                <p className="font-sans text-xs font-semibold uppercase text-editorial-burgundy">In this article</p>
                <ArticleContents />
              </nav>
            </aside>

            <div className="lg:hidden">
              <details className="border-y border-editorial-gold/60 py-4">
                <summary className="cursor-pointer font-sans text-sm font-semibold text-editorial-burgundy">
                  In this article
                </summary>
                <nav aria-label="Article contents">
                  <ArticleContents />
                </nav>
              </details>
            </div>

            <article className="article-copy mx-auto w-full max-w-3xl min-w-0">
              <ArticleBody />
            </article>
          </div>
        </Container>
      </section>

      <section className="border-t border-editorial-gold/50 bg-editorial-cream py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-6xl">
            <p className="font-sans text-xs font-semibold uppercase text-editorial-burgundy sm:text-sm">
              Continue reading
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-editorial-charcoal sm:text-4xl">
              Related articles
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <Link
                to="/author-website"
                className="group flex min-w-0 flex-col border border-editorial-gold/50 bg-editorial-white transition-colors hover:border-editorial-burgundy"
              >
                <img
                  src={manuscript}
                  alt="A manuscript page, books, and reading glasses"
                  className="aspect-[3/2] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-sans text-xs font-semibold uppercase text-editorial-burgundy">Author Website</p>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-editorial-charcoal">
                    5 Problems Authors Face When They Don’t Have a Professional Website
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-editorial-muted">
                    Five practical challenges authors face without a professional website, and how a central online home can help.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-editorial-burgundy">
                    Read article <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              {relatedBlogPosts.map((post) => {
                const image = post.slug === "how-to-build-an-author-brand" ? library : heroDesk;
                const alt = post.slug === "how-to-build-an-author-brand"
                  ? "A quiet reading room lined with books"
                  : "An open book on a writing desk";
                return (
                  <Link
                    key={post.slug}
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="group flex min-w-0 flex-col border border-editorial-gold/50 bg-editorial-white transition-colors hover:border-editorial-burgundy"
                  >
                    <img
                      src={image}
                      alt={alt}
                      className="aspect-[3/2] w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="font-sans text-xs font-semibold uppercase text-editorial-burgundy">{post.category}</p>
                      <h3 className="mt-3 font-serif text-xl leading-snug text-editorial-charcoal">{post.title}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-editorial-muted">{post.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-editorial-burgundy">
                        Read article <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-editorial-charcoal py-16 text-editorial-white sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-sans text-xs font-semibold uppercase text-editorial-gold sm:text-sm">
              Magahit Author Marketing
            </p>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-editorial-white sm:text-4xl">
              Your Next Book Deserves an Audience That&apos;s Already Excited to Read It.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-editorial-white/80 sm:text-lg">
              Build a recognizable author brand, attract the right readers, develop a loyal community and create a stronger foundation for every book you publish.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta
                to="/contact"
                className="bg-editorial-burgundy text-editorial-white hover:bg-editorial-burgundy/90 tracking-normal"
              >
                BUILD MY READER COMMUNITY
              </Cta>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-editorial-white/20 pt-6 text-sm text-editorial-white/80">
              <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 hover:text-editorial-gold">
                <Mail aria-hidden="true" className="h-4 w-4 text-editorial-gold" />
                {BRAND.email}
              </a>
              <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-editorial-gold">
                <MessageCircle aria-hidden="true" className="h-4 w-4 text-editorial-gold" />
                WhatsApp {BRAND.phone}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}