import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { BASE_VIDEOS, featuredVideos, thumbnail, player } from '@/lib/voz-videos';

type Props = { params: { slug: string } };
export function generateStaticParams() {
  return featuredVideos.map(v => ({ slug: v.slug }));
}
export function generateMetadata({ params }: Props): Metadata {
  const v = featuredVideos.find(item => item.slug === params.slug);
  if (!v) return {};
  const url = BASE_VIDEOS + '/videos/' + v.slug;
  return {
    title: v.title + ' | TV Voz de Brasília',
    description: v.description,
    alternates: { canonical: url },
    openGraph: { title: v.title, description: v.description, url, images: [thumbnail(v.id)], type: 'website' },
  };
}
export default function WatchVideo({ params }: Props) {
  const v = featuredVideos.find(item => item.slug === params.slug);
  if (!v) notFound();
  const data = { '@context':'https://schema.org', '@type':'VideoObject', name:v.title, description:v.description, thumbnailUrl:[thumbnail(v.id)], uploadDate:v.uploadDate, duration:v.duration, embedUrl:player(v.id), publisher:{ '@type':'Organization',name:'TV Voz de Brasília',url:BASE_VIDEOS } };
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-5xl mx-auto px-4 pt-[190px] lg:pt-[220px] pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}} />
        <a href="/videos" className="underline text-green-800">Todos os vídeos da TV Voz de Brasília</a>
        <h1 className="text-3xl font-black text-gray-900 mt-4 mb-5">{v.title}</h1>
        <div className={v.vertical ? 'mx-auto max-w-sm aspect-[9/16] bg-black rounded-lg overflow-hidden' : 'w-full aspect-video bg-black rounded-lg overflow-hidden'}>
          <iframe src={player(v.id)} title={v.title} className="w-full h-full" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
        <p className="mt-6 text-lg text-gray-700">{v.description}</p>
        <p className="mt-3 text-sm text-gray-600">Publicado em {new Date(v.uploadDate).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'})} no canal oficial TV Voz de Brasília.</p>
        <div className="flex flex-wrap gap-5 mt-6"><a className="font-bold underline text-green-800" href={'https://www.youtube.com/watch?v='+v.id} target="_blank" rel="noreferrer">Assistir no YouTube</a><a className="font-bold underline text-green-800" href="https://www.instagram.com/tvvozdebrasilia/reels/" target="_blank" rel="noreferrer">Mais Reels no Instagram</a></div>
      </main>
      <Footer />
    </div>
  );
}
