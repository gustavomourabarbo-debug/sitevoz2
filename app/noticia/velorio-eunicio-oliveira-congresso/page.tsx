import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';

const title = 'Familiares e autoridades prestam homenagem a Eunício Oliveira no Congresso';
const description = 'O presidente da Câmara, Hugo Motta, esteve no Salão Negro. Paulo Fayad acompanha a cerimônia no local pela TV Voz de Brasília.';
const image = '/velorio-eunicio/6527.jpg';
const photos = [6522, 6524, 6525, 6526];

export const metadata = {
  title: title + ' | TV Voz de Brasília',
  description,
  alternates: { canonical: 'https://www.vozdebrasilia.com.br/noticia/velorio-eunicio-oliveira-congresso' },
  openGraph: { images: ['https://www.vozdebrasilia.com.br' + image] },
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
            <img src={image} alt="Cerimônia de despedida de Eunício Oliveira no Salão Negro do Congresso" className="w-full max-h-[620px] object-contain" />
            <figcaption className="text-sm text-slate-600">Foto: Paulo Fayad/TV Voz de Brasília.</figcaption>
          </figure>
          <p>Familiares e autoridades se reuniram nesta terça-feira (1º) no Salão Negro do Congresso Nacional, em Brasília, para a despedida do deputado federal Eunício Oliveira (MDB-CE). A cerimônia contou com a presença do presidente da Câmara dos Deputados, Hugo Motta. A agenda oficial do Senado informa que a cerimônia está marcada das 10h10 às 13h.</p>
          <p>Eunício morreu no domingo (29), em Brasília, aos 74 anos. Ele representou o Ceará na Câmara dos Deputados e presidiu o Senado e o Congresso Nacional de 2017 a 2019. Também foi ministro das Comunicações de 2004 a 2005.</p>
          <p>O presidente da Câmara, Hugo Motta, decretou luto oficial de três dias e destacou a capacidade de diálogo do parlamentar.</p>
          <p className="text-sm text-slate-600">Cobertura no local: Paulo Fayad, TV Voz de Brasília. Informações de serviço: Senado Federal.</p>
          <p>O deputado distrital Chico Vigilante também esteve no Salão Negro e prestou homenagem a Eunício Oliveira.</p>
          <figure>
            <img src="/velorio-eunicio/6528.jpg" alt="Chico Vigilante no velório de Eunício Oliveira" className="max-h-[620px] w-full object-contain" loading="lazy" />
            <figcaption className="text-sm text-slate-600">Chico Vigilante no Salão Negro. Foto de Paulo Fayad/TV Voz de Brasília.</figcaption>
          </figure>
          <section id="chegada-de-lula" className="space-y-3" aria-labelledby="lula-video-title">
            <h2 id="lula-video-title" className="text-2xl font-bold">Lula chega ao Salão Negro para homenagear Eunício Oliveira</h2>
            <p>O presidente Luiz Inácio Lula da Silva chegou ao Congresso Nacional para prestar homenagem ao ex-presidente do Senado.</p>
            <video src="https://static.metricool.com/planner/202612/6885599-file-17070685483592526359.mp4" controls playsInline preload="metadata" className="mx-auto w-full max-w-sm rounded-lg bg-slate-950" aria-label="Vídeo da chegada de Lula ao Salão Negro" />
            <p className="text-sm text-slate-600">Imagens de Paulo Fayad/TV Voz de Brasília.</p>
          </section>
          <h2 id="homenagens-da-sociedade" className="text-2xl font-bold">Dezenas de homenagens da sociedade</h2>
          <p>Dezenas de coroas de flores acompanharam a despedida de Eunício Oliveira no Congresso. As faixas traziam mensagens de pesar e solidariedade assinadas por amigos, famílias e entidades, entre elas o MDB Nacional.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((photo) => (
              <figure key={photo}>
                <img src={`/velorio-eunicio/homenagens-${photo}.jpg`} alt="Coroas de flores com mensagens em homenagem a Eunício Oliveira" className="h-auto w-full" loading="lazy" />
                <figcaption className="text-sm text-slate-600">Paulo Fayad/TV Voz de Brasília</figcaption>
              </figure>
            ))}
          </div>
          <h2 className="text-2xl font-bold">Fotos da despedida no Congresso</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {photos.map((photo) => (
              <figure key={photo}>
                <img src={`/velorio-eunicio/${photo}.jpg`} alt="Registro da cerimônia no Salão Negro do Congresso" className="h-auto w-full" loading="lazy" />
                <figcaption className="text-sm text-slate-600">Paulo Fayad/TV Voz de Brasília</figcaption>
              </figure>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
