import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/lib/posts';
import type { Block, CtaButton, Post } from '@/lib/posts';

function Btn({ b, variant }: { b: CtaButton; variant: 'solid' | 'outline' }) {
  const cls =
    variant === 'solid'
      ? 'bg-white text-[#195682] hover:bg-gray-100 shadow-lg'
      : 'border-2 border-white/80 text-white hover:bg-white/10';
  return (
    <a
      href={b.href}
      {...(b.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-bold transition-colors ${cls}`}
    >
      {b.label}
    </a>
  );
}

function RenderBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="pt-8 text-2xl sm:text-3xl font-extrabold text-[#195682] leading-snug border-l-4 border-[#195682] pl-4">
          {block.text}
        </h2>
      );

    case 'p':
      return <p className="text-lg leading-relaxed">{block.text}</p>;

    case 'list':
      return (
        <ul className="space-y-3">
          {block.items.map((item, i) => (
            <li
              key={i}
              className={`flex gap-3 rounded-2xl p-4 ${
                block.style === 'cross' ? 'bg-red-50' : 'bg-[#195682]/5'
              }`}
            >
              <span
                aria-hidden
                className={`shrink-0 font-bold ${
                  block.style === 'cross' ? 'text-red-600' : 'text-[#195682]'
                }`}
              >
                {block.style === 'cross' ? '✕' : block.style === 'bullet' ? '★' : '✓'}
              </span>
              <span className="text-base sm:text-lg">{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'benefits':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((b, i) => (
            <div
              key={i}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#195682] text-sm font-bold text-white">
                {i + 1}
              </div>
              <p className="mt-3 font-bold text-gray-900">{b.title}</p>
              <p className="mt-1 text-sm sm:text-base text-gray-600">{b.text}</p>
            </div>
          ))}
        </div>
      );

    case 'callout':
      return (
        <div className="rounded-3xl border-2 border-[#195682] bg-[#195682]/5 p-6 sm:p-8">
          {block.title && (
            <p className="text-xl sm:text-2xl font-extrabold text-[#195682]">{block.title}</p>
          )}
          <p className={`${block.title ? 'mt-2' : ''} text-lg`}>{block.text}</p>
        </div>
      );

    case 'guarantee':
      return (
        <div className="relative overflow-hidden rounded-3xl bg-[#195682] p-7 sm:p-10 text-white text-center">
          <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="mx-auto h-14 w-14 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 3l8 3v6c0 4.5-3.2 8.3-8 9-4.8-.7-8-4.5-8-9V6l8-3z" />
            <path d="M8.5 12.5l2.5 2.5 4.5-5" />
          </svg>
          <p className="mt-4 text-2xl sm:text-3xl font-extrabold leading-snug">{block.title}</p>
          <p className="mt-3 text-white/90 text-lg">{block.text}</p>
          {block.points && (
            <ul className="mt-5 flex flex-col sm:flex-row sm:justify-center gap-2 sm:gap-6 font-semibold">
              {block.points.map((p, i) => (
                <li key={i}>✓ {p}</li>
              ))}
            </ul>
          )}
        </div>
      );

    case 'image':
      return (
        <figure className="space-y-2">
          <div className="relative w-full aspect-[16/10] overflow-hidden rounded-3xl shadow-md">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          {block.caption && (
            <figcaption className="text-center text-sm text-gray-500">{block.caption}</figcaption>
          )}
        </figure>
      );

    case 'cta':
      return (
        <div className="rounded-3xl bg-gradient-to-br from-[#195682] to-[#0f3a5a] p-7 sm:p-10 text-center text-white shadow-xl">
          <p className="text-xl sm:text-2xl font-extrabold leading-snug">{block.title}</p>
          {block.text && <p className="mt-3 text-white/90">{block.text}</p>}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            {block.buttons.map((b, i) => (
              <Btn key={i} b={b} variant={i === 0 ? 'solid' : 'outline'} />
            ))}
          </div>
        </div>
      );

    case 'ps':
      return (
        <p className="rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-5 text-lg">
          <span className="font-extrabold text-[#195682]">{block.label}</span> {block.text}
        </p>
      );

    default:
      return null;
  }
}

export default function SalesLetter({ post }: { post: Post }) {
  const s = post.sales;
  if (!s) return null;

  return (
    <main className="pb-24 sm:pb-0">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#195682] via-[#17496f] to-[#0f3a5a] text-white">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 pt-10 pb-24 sm:pt-16 sm:pb-32 text-center">
          <Link href="/blog" className="text-sm font-medium text-white/80 hover:underline">
            ← Back to Blog
          </Link>
          <p className="mt-6 inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
            {s.eyebrow}
          </p>
          <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold leading-tight">{s.headline}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-xl text-white/90">{s.subheadline}</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Btn b={s.primaryCta} variant="solid" />
            {s.secondaryCta && <Btn b={s.secondaryCta} variant="outline" />}
          </div>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {s.stats.map((st, i) => (
              <div key={i} className="rounded-2xl bg-white/10 p-3 sm:p-4 backdrop-blur-sm">
                <p className="text-xl sm:text-3xl font-extrabold">{st.value}</p>
                <p className="mt-1 text-[11px] sm:text-sm text-white/80 leading-tight">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (hidden until you add real ones) */}
      {s.testimonials && s.testimonials.length > 0 && (
        <section className="relative -mt-14 px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
            {s.testimonials.map((t, i) => (
              <blockquote
                key={i}
                className="rounded-3xl bg-white p-6 shadow-xl border border-gray-100"
              >
                <p className="font-bold text-[#195682] leading-snug">“{t.quote}”</p>
                <footer className="mt-4 text-sm">
                  <span className="font-semibold text-gray-900">{t.name}</span>
                  <span className="block text-gray-500">{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* THE LETTER */}
      <section
        className={`relative px-4 sm:px-6 ${
          s.testimonials && s.testimonials.length > 0 ? 'mt-10' : '-mt-14'
        }`}
      >
        <article className="mx-auto max-w-3xl rounded-3xl border border-gray-100 bg-white p-6 sm:p-12 shadow-xl">
          <p className="text-sm font-semibold text-gray-500">{formatDate(post.date)}</p>
          <div className="mt-6 space-y-6 text-gray-700">
            {post.blocks?.map((b, i) => (
              <RenderBlock key={i} block={b} />
            ))}
          </div>
        </article>
      </section>

      {/* PROOF WALL (hidden until you add screenshots) */}
      {s.screenshots && s.screenshots.length > 0 && (
        <section className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#195682]">
            See Prepzora in action
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.screenshots.map((img, i) => (
              <figure key={i} className="space-y-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gray-100 shadow-md">
                  <Image
                    src={img.src}
                    alt={img.caption ?? post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                {img.caption && (
                  <figcaption className="text-center text-sm text-gray-500">{img.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="mx-auto mt-14 max-w-3xl px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#195682] to-[#0f3a5a] p-8 sm:p-12 text-center text-white shadow-xl">
          <p className="text-2xl sm:text-3xl font-extrabold leading-snug">
            Every week without structured practice is a week of weak topics left unfixed.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Btn b={s.primaryCta} variant="solid" />
            {s.secondaryCta && <Btn b={s.secondaryCta} variant="outline" />}
          </div>
        </div>
      </section>

      {/* STICKY MOBILE CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 p-3 backdrop-blur sm:hidden">
        <a
          href={s.primaryCta.href}
          className="block rounded-full bg-[#195682] py-3.5 text-center font-bold text-white"
        >
          {s.primaryCta.label}
        </a>
      </div>
    </main>
  );
}