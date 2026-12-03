export type CoverStory = {
  href: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  credit?: string;
};

const sponsors = [
  { name: 'Bontempo', description: 'Móveis planejados e design para a casa', image: '/anuncios/bontempo.jpg', href: 'https://www.bontempo.com.br/' },
  { name: 'Coreto Móveis Corporativos', description: 'Mobiliário para escritórios e ambientes de trabalho', image: '/anuncios/coreto.jpg', href: 'https://casapark.com.br/loja/coreto-moveis/' },
  { name: 'Snaider Engenharia', description: 'Obras, reformas e soluções em engenharia', image: '/anuncios/snaider.jpg', href: 'https://www.google.com/search?q=Snaider+engenharia+Bras%C3%ADlia' },
];

function StoryCard({ story, lead = false, compact = false }: { story: CoverStory; lead?: boolean; compact?: boolean }) {
  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <a href={story.href} className={`group h-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700 ${compact ? "grid grid-cols-[minmax(0,37%)_minmax(0,1fr)]" : "block"}`}>
        <figure className={`grid grid-cols-[minmax(0,1fr)_auto] overflow-hidden bg-slate-900 ${compact ? "min-h-[125px]" : ""}`}>
          <div className="relative min-w-0">
            <img
              src={story.image}
              alt=""
              loading={lead ? 'eager' : 'lazy'}
              className={lead ? 'block aspect-[16/9] w-full object-cover' : compact ? 'absolute inset-0 h-full w-full object-cover' : 'block aspect-[2/1] w-full object-cover'}
            />
          </div>
          {story.credit && (
            <figcaption className="bg-slate-950 px-0.5 py-1 text-[9px] leading-none text-white [overflow-wrap:anywhere] [writing-mode:vertical-rl]">
              {story.credit}
            </figcaption>
          )}
        </figure>
        <div className={lead ? 'p-5 sm:p-7' : 'p-4'}>
          <p className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-slate-600">
            <span className="uppercase tracking-wide text-blue-800">{story.category}</span>
            <span>{story.date}</span>
          </p>
          <h2 className={lead ? 'mt-2 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 group-hover:text-blue-800 sm:text-4xl' : 'mt-2 text-xl font-extrabold leading-tight tracking-tight text-slate-950 group-hover:text-blue-800'}>{story.title}</h2>
          <p className={lead ? 'mt-3 text-base leading-relaxed text-slate-700' : 'mt-2 text-sm leading-relaxed text-slate-700'}>{story.excerpt}</p>
        </div>
      </a>
    </article>
  );
}

export function EditorialCover({ stories, date, isToday }: { stories: CoverStory[]; date?: string; isToday: boolean }) {
  const [lead, ...rest] = stories;
  if (!lead) return null;

  return (
    <section aria-labelledby="capa-editorial" className="border-b border-slate-200 bg-[#f1f5fa]">
      <div className="mx-auto max-w-[1400px] px-4 pb-8 pt-6 sm:px-6 sm:pt-9">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-slate-300 pb-4">
          <div>
            <p className="mb-1 text-xs font-bold tracking-wide text-blue-800">{date}</p>
            <h1 id="capa-editorial" className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{isToday ? 'Notícias de hoje' : 'Últimas notícias'}</h1>
          </div>
          <a href="/charges" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-blue-900 hover:border-blue-800">Charges →</a>
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <StoryCard story={lead} lead />
          <div className="grid gap-3">
            {rest.map(story => <StoryCard key={story.href} story={story} compact />)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CoverSponsors() {
  return (
    <section aria-labelledby="publicidade-capa" className="mx-auto max-w-[1400px] px-4 py-7 sm:px-6">
      <h2 id="publicidade-capa" className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-600">Publicidade</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {sponsors.map(ad => (
          <a key={ad.name} href={ad.href} rel="sponsored noopener noreferrer" target="_blank" className="group flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 hover:border-blue-700">
            <img src={ad.image} alt="" loading="lazy" className="aspect-[4/3] w-24 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 py-2 pr-1">
              <p className="text-base font-extrabold leading-tight text-slate-950 group-hover:text-blue-800">{ad.name} <span aria-hidden="true">↗</span></p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{ad.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function PreviousCover({ stories }: { stories: CoverStory[] }) {
  return (
    <section id="destaques-anteriores" aria-labelledby="titulo-destaques-anteriores" className="mx-auto max-w-[1400px] px-4 pb-7 sm:px-6">
      <h2 id="titulo-destaques-anteriores" className="mb-5 border-t border-slate-300 pt-6 text-3xl font-black tracking-tight text-slate-950">Destaques anteriores</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map(story => <StoryCard key={story.href} story={story} />)}
      </div>
    </section>
  );
}
