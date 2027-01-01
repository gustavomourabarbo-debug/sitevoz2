import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Nina — Turma da Natureza | TV Voz de Brasília',
  description: 'Aventuras infantis de Nina sobre amizade, animais e educação ambiental.',
  alternates: { canonical: 'https://www.vozdebrasilia.com.br/nina-turma-da-natureza' },
};

export default function NinaPage() {
  return (
    <>
      <Header />
      <main className="bg-[#f3f8ef] text-[#173b2c]">
        <section className="bg-[#174936] text-white border-b-4 border-[#b7d67c]">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">Nina — Turma da Natureza</h1>
            <p className="mt-4 max-w-3xl text-lg text-green-50">A série infantil da TV Voz de Brasília que convida as famílias a descobrir a natureza, cuidar do planeta e valorizar a amizade.</p>
          </div>
        </section>
        <div className="max-w-6xl mx-auto px-6 py-10">
          <article className="grid md:grid-cols-[1fr_420px] gap-8 p-6 md:p-8 bg-white rounded-2xl border border-green-200">
            <div>
              <p className="font-bold text-green-800">Episódio 5 · 1 de janeiro de 2027</p>
              <h2 className="text-3xl md:text-4xl font-black mt-2">O Rio que Ficou Triste</h2>
              <p className="mt-4 leading-relaxed">Nina descobre por que as árvores nas margens são importantes para os rios. Acompanhe esta aventura sobre educação ambiental e o cuidado com a natureza.</p>
              <a className="inline-block mt-5 rounded-lg bg-green-800 px-5 py-3 text-white font-bold hover:bg-green-900" href="https://www.youtube.com/shorts/zre_w9J5zBk" target="_blank" rel="noopener noreferrer">Assistir no YouTube</a>
              <a className="inline-block mt-5 ml-2 rounded-lg border border-green-800 px-5 py-3 text-green-800 font-bold" href="https://www.instagram.com/reel/Dhqbaw-KZct/" target="_blank" rel="noopener noreferrer">Ver no Instagram</a>
            </div>
            <iframe className="w-full h-[580px] md:h-[620px] border-0 rounded-xl bg-green-50" src="https://www.youtube-nocookie.com/embed/zre_w9J5zBk" title="Nina — episódio 5: O Rio que Ficou Triste" loading="lazy" allowFullScreen />
          </article>
          <section aria-label="Mais aventuras" className="mt-9"><h2 className="text-2xl font-black mb-4">Mais aventuras da Turma da Natureza</h2><div className="grid gap-3"><a className="block rounded-xl border border-green-200 bg-white p-4 font-bold text-green-800 hover:bg-green-50" href="https://www.youtube.com/shorts/gFCwBqQQREY" target="_blank" rel="noopener noreferrer">Nina e a Sementinha — Episódio 1 — Assistir no YouTube</a><a className="block rounded-xl border border-green-200 bg-white p-4 font-bold text-green-800 hover:bg-green-50" href="https://www.youtube.com/shorts/0HqJVMGE_oM" target="_blank" rel="noopener noreferrer">Uma gotinha salva a flor da Nina! — Assistir no YouTube</a></div></section>
          <Link className="inline-block mt-6 text-green-800 font-bold underline" href="/">Voltar à capa</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}