import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';

const title = 'Congresso Nacional recebe velório de Eunício Oliveira nesta terça-feira';
const description = 'Paulo Fayad, da TV Voz de Brasília, está no Congresso para acompanhar a despedida do deputado e ex-presidente do Senado.';
const image = 'https://www.camara.leg.br/midias/image/2026/11/img20260505171109152-768x473.jpg';

export const metadata = {
  title: title + ' | TV Voz de Brasília',
  description,
  alternates: { canonical: 'https://www.vozdebrasilia.com.br/noticia/velorio-eunicio-oliveira-congresso' },
  openGraph: { images: [image] },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <GdfCampaignBanner />
        <article className="mx-auto max-w-5xl space-y-5 px-5 py-8 text-lg leading-8">
          <p className="font-bold uppercase text-blue-800">Política · Brasília</p>
          <h1 className="text-4xl font-black leading-tight">{title}</h1>
          <p className="text-sm text-slate-600">TV Voz de Brasília · 1º de dezembro de 2026</p>
          <p className="font-semibold">{description}</p>
          <figure>
            <img src={image} alt="Eunício Oliveira discursa na tribuna da Câmara dos Deputados" className="w-full max-h-[620px] object-contain" />
            <figcaption className="text-sm text-slate-600">Foto de arquivo de Renato Araújo/Câmara dos Deputados.</figcaption>
          </figure>
          <p>O deputado federal Eunício Oliveira (MDB-CE) é velado nesta terça-feira (1º) no Salão Negro do Congresso Nacional, em Brasília. A agenda oficial do Senado informa que a cerimônia está marcada das 10h10 às 13h.</p>
          <p>Eunício morreu no domingo (29), em Brasília, aos 74 anos. Ele representou o Ceará na Câmara dos Deputados e presidiu o Senado e o Congresso Nacional de 2017 a 2019. Também foi ministro das Comunicações de 2004 a 2005.</p>
          <p>O presidente da Câmara, Hugo Motta, decretou luto oficial de três dias e destacou a capacidade de diálogo do parlamentar.</p>
          <p className="text-sm text-slate-600">Fontes: agenda oficial do Senado Federal e Agência Câmara.</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
