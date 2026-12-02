import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';

const title = 'Natal no Palácio da Alvorada tem entrada gratuita e programação ao ar livre';
const description = 'A programação vai de 12 de dezembro de 2026 a 5 de janeiro de 2027, das 18h às 22h.';
const image = '/images/editorial/palacio-alvorada-arquivo.jpg';

export const metadata = {
  title: title + ' | TV Voz de Brasília',
  description,
  alternates: { canonical: 'https://www.vozdebrasilia.com.br/noticia/natal-palacio-da-alvorada' },
  openGraph: { images: ['https://www.vozdebrasilia.com.br' + image] },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <GdfCampaignBanner />
        <article className="mx-auto max-w-5xl space-y-5 px-5 py-8 text-lg leading-8">
          <p className="font-bold uppercase text-blue-800">Cultura · Brasília</p>
          <h1 className="text-4xl font-black leading-tight">{title}</h1>
          <p className="text-sm text-slate-600">TV Voz de Brasília · 01/12/2026</p>
          <p className="font-semibold">{description}</p>
          <figure>
            <img src={image} alt="Foto de arquivo do Palácio da Alvorada" className="w-full max-h-[620px] object-contain" />
            <figcaption className="text-sm text-slate-600">Foto de arquivo de Jorge Morais / <a href="https://commons.wikimedia.org/wiki/File:Palacio_da_Alvorada.jpeg" className="underline">Wikimedia Commons</a>. <a href="https://creativecommons.org/licenses/by-sa/3.0/" className="underline">CC BY-SA 3.0</a>. Imagem redimensionada.</figcaption>
          </figure>
          <p>Pela primeira vez, o Palácio da Alvorada recebe uma programação especial de Natal gratuita e aberta ao público. O evento acontece na área de visitação da residência oficial, às margens do Lago Paranoá.</p>
          <p>Artistas da região, corais e pequenas orquestras se apresentam nos fins de semana e feriados. A programação prevê ônibus gratuitos com saída da Rodoviária do Plano Piloto nas noites de apresentação.</p>
          <p>O projeto é realizado por meio da Lei Rouanet, com patrocínio da Petrobras e da BB Seguros.</p>
          <p className="text-sm text-slate-600">Fontes: Correio Braziliense e Metrópoles, com informações do Palácio do Planalto.</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
