import { edicao1412 } from '@/lib/edicao-1412-autoral';
import { edicao1312 } from '@/lib/edicao-1312-autoral';
import Link from 'next/link';
import { edicao1212 } from '@/lib/edicao-1212-autoral';
import { edicao0612 } from '@/lib/edicao-0612-autoral';
import { edicao0512 } from '@/lib/edicao-0512-autoral';
import { edicao0412 } from '@/lib/edicao-0412-autoral';
import { edicao0312 } from '@/lib/edicao-0312-autoral';
import { CoverSponsors, EditorialCover, PreviousCover, type CoverStory } from '@/components/home/EditorialCover';
import { boletim2711 } from '@/lib/boletim-2711';
import DetranCampaignBanner from '@/components/common/DetranCampaignBanner';
import Header from '@/components/layout/Header';
import Cop31Highlights from '@/components/home/Cop31Highlights';
import Capa21Nov2026 from '@/components/home/Capa21Nov2026';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';
import BrasiliaHighlights from '@/components/home/BrasiliaHighlights';
import ClubePermutasConvite from '@/components/home/ClubePermutasConvite';
import LatestNews from '@/components/home/LatestNews';
import InterviewsSection from '@/components/home/InterviewsSection';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import CategoriesSection from '@/components/home/CategorySection';
import { decodeHtml, getPosts, getInterviewPosts } from "../lib/wordpress";
import PremiumBanner from '@/components/common/PremiumBanner';
import MosaicHighlights from '@/components/common/MosaicHighlights';
import MaceioShowcase from '@/components/home/MaceioShowcase';
import ViralStrip from '@/components/home/ViralStrip';
import InstagramVideoBanner from '@/components/common/InstagramVideoBanner';
import SponsorBanner from '@/components/common/SponsorBanner';
import TopStoryBanner from '@/components/common/TopStoryBanner';

const edicaoBrasilia09 = [
{
  "slug": "educacao-carreiras-cultura",
  "category": "Educação, Carreiras e Cultura",
  "title": "Orquestra de Bandolins de Brasília celebra dois séculos do instrumento no Brasil",
  "date": "09/12",
  "source": "Assessoria da Orquestra de Bandolins de Brasília",
  "lead": "Vivaldi, Ernesto Nazareth e Jacob do Bandolim entram no mesmo programa neste domingo, 13 de dezembro. Às 17h, a Orquestra de Bandolins de Brasília apresenta o concerto gratuito “200 Anos do Bandolim no Brasil” no SESI Lab, na capital federal.",
  "context": "Fernando Duarte assina a direção musical, os arranjos e a regência. Os 20 músicos distribuem-se entre bandolins de oito e dez cordas e bandolas. O repertório passa também por Mozart e Hamilton de Holanda.",
  "image": "https://www.voznewsbrasil.com.br/assets/orquestra-bandolins-gabriel-migao.webp",
  "url": "",
  "href": "/noticias/concerto-bandolins-brasilia-sesi-lab.html"
},
  {
    "slug": "poder-justica-cidadania",
    "category": "Poder, Justiça e Cidadania",
    "title": "Projeto sobre o BRB abre discussão sobre quem poderá assumir o controle do banco",
    "date": "09/12",
    "source": "Radioagência Nacional",
    "lead": "A proposta enviada pelo GDF à Câmara Legislativa abre a possibilidade de transferir o controle do BRB à União ou de privatizar o banco. A iniciativa ocorre após as perdas associadas às operações com o Banco Master.",
    "context": "A tramitação do texto é a próxima etapa. A autorização legislativa e as condições de uma eventual transferência são decisões distintas.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  },
  {
    "slug": "saude-beleza",
    "category": "Saúde e Bem-Estar",
    "title": "Conselho Nacional de Saúde debate financiamento do SUS em Brasília",
    "date": "09/12",
    "source": "Conselho Nacional de Saúde",
    "lead": "A última reunião ordinária do ano do Conselho Nacional de Saúde começa nesta quarta-feira em Brasília e segue até sexta. A agenda inclui o financiamento do SUS e os preparativos para a 18ª Conferência Nacional de Saúde.",
    "context": "O conselho também incluiu na pauta o complexo industrial da saúde, direitos humanos e o enfrentamento ao HIV e à aids.",
    "image": "https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/saude.jpg"
  },
  {
    "slug": "agenda-brasilia",
    "category": "Brasília",
    "title": "Brasília recebe segundo dia de seminário sobre participação social",
    "date": "09/12",
    "source": "Secretaria-Geral da Presidência da República",
    "lead": "O seminário Governo do Povo chega ao segundo dia nesta quarta-feira, no Centro Internacional de Convenções do Brasil. A programação reúne representantes do governo federal e da sociedade civil em Brasília.",
    "context": "A agenda discute mecanismos para a participação de cidadãos e organizações na formulação de políticas públicas.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  },
  {
    "slug": "moveis-decoracao",
    "category": "Casa, Móveis e Decoração",
    "title": "Indicação na CLDF propõe destinar terreno a campus da UnB no Paranoá Parque",
    "date": "09/12",
    "source": "Diário da Câmara Legislativa do DF",
    "lead": "Uma indicação publicada nesta quarta-feira sugere que o GDF, em articulação com a UnB, destine uma área no Paranoá Parque à construção de um campus.",
    "context": "A indicação registra uma proposta. A destinação do terreno, o projeto e o cronograma dependem de decisões posteriores dos órgãos envolvidos.",
    "image": "https://www.voznewsbrasil.com.br/assets/verticais-2026-10/casa.jpg"
  },
  {
    "slug": "estilo-esporte-experiencias",
    "category": "Estilo, Esporte e Experiências",
    "title": "Palmeiras tem estreia contra o Toluca na agenda da Copa Intercontinental",
    "date": "Agenda · 09/12",
    "source": "Agência Brasil",
    "lead": "O Palmeiras entra na Copa Intercontinental da FIFA diante do Toluca, do México. A partida está marcada para esta quarta-feira em Doha, no Catar, segundo a programação publicada pela Agência Brasil.",
    "context": "O clube brasileiro chega ao torneio após conquistar a Copa do Brasil. O duelo internacional é disputado em jogo eliminatório.",
    "image": "https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/estilo.jpg"
  }
];

const edicaoBrasilia08 = [
  {
    "slug": "poder-justica-cidadania",
    "category": "Poder, Justiça e Cidadania",
    "title": "GDF envia à Câmara Legislativa proposta sobre o controle do BRB",
    "date": "08/12",
    "source": "UOL, com confirmação da assessoria do GDF",
    "lead": "O Governo do Distrito Federal encaminhou à Câmara Legislativa uma proposta que autoriza a transferência do controle do Banco de Brasília. Segundo o UOL, a redação prioriza a transferência a um ente público federal e admite negociar uma venda.",
    "context": "O protocolo abre uma etapa legislativa. A análise dos distritais e as condições de uma eventual transação são os próximos pontos a acompanhar.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  },
  {
    "slug": "saude-beleza",
    "category": "Saúde e Bem-Estar",
    "title": "Celina Leão apresenta ao MPDFT propostas para reorganizar a saúde do DF",
    "date": "08/12 · reunião em 07/12",
    "source": "Portal do Callado",
    "lead": "A governadora Celina Leão apresentou a representantes do Ministério Público do DF e Territórios as linhas de uma reorganização da rede pública de saúde. A reunião ocorreu no Palácio do Buriti, na segunda-feira.",
    "context": "Entre os pontos divulgados estão a redução de entraves administrativos, o monitoramento da rede e a elaboração de um diagnóstico. Os prazos, as metas e os efeitos sobre o atendimento serão centrais para avaliar a proposta.",
    "image": "https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/saude.jpg"
  },
  {
    "slug": "agenda-brasilia",
    "category": "Brasília",
    "title": "Brasília recebe seminário federal de participação social nos dias 8 e 9",
    "date": "07/12 · evento em 08 e 09/12",
    "source": "Secretaria-Geral da Presidência da República",
    "lead": "A Secretaria-Geral da Presidência realiza nesta terça e quarta o seminário Governo do Povo, no Centro Internacional de Convenções do Brasil, em Brasília.",
    "context": "A programação reúne gestores e representantes da sociedade civil para discutir mecanismos de participação social e encaminhar propostas ao governo federal.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg"
  },
  {
    "slug": "economia-negocios-consumo",
    "category": "Economia, Negócios e Consumo",
    "title": "Mutirão do Procon-DF para dívidas com o BRB vai até sexta-feira",
    "date": "27/11 · serviço até 11/12",
    "source": "Agência Brasília",
    "lead": "O Procon-DF mantém até 11 de dezembro o mutirão de renegociação de dívidas ligado ao BRB. O atendimento presencial atende clientes do BRBCard e do banco, e a Financeira BRB dispõe de canal pelo WhatsApp.",
    "context": "Antes de fechar acordo, o consumidor pode comparar o desconto à vista com o custo total do parcelamento e confirmar por escrito as condições oferecidas.",
    "image": "https://www.voznewsbrasil.com.br/assets/verticais-2026-10/economia.jpg"
  },
  {
    "slug": "estilo-esporte-experiencias",
    "category": "Estilo, Esporte e Experiências",
    "title": "Zanara é apresentada como mascote da Copa do Mundo Feminina de 2027",
    "date": "07/12 · apresentação em 06/12",
    "source": "Ministério do Esporte",
    "lead": "Zanara, arara inspirada na biodiversidade brasileira, foi apresentada como mascote da Copa do Mundo Feminina da FIFA de 2027. Marta participou da apresentação, realizada na CCXP, em São Paulo.",
    "context": "A escolha associa o torneio à fauna brasileira e oferece um símbolo para as ações de divulgação da competição que será sediada no país.",
    "image": "https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/estilo.jpg"
  }
];

export const revalidate = 61;

export default async function Home() {
  const feedPosts = await getPosts(150);
  const interviews = await getInterviewPosts(40);

  const posts = feedPosts.filter((p: any) => {
    const texto = `${p?.title?.rendered ?? p?.title ?? ''} ${p?.excerpt?.rendered ?? p?.excerpt ?? ''}`
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return !(texto.includes('datafolha') && texto.includes('flavio bolsonaro') && !String(p?.date || '').startsWith('2026-10-04'));
  });

  const norm = (p: any) =>
    `${p?.title?.rendered ?? ''} ${p?.excerpt?.rendered ?? ''} ${p?.category ?? ''} ${p?.categorySlug ?? ''}`
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  const isMaceio = (p: any) =>
    /maceio|alagoas|pajucara|ponta verde|praia do frances|maragogi|sao miguel dos milagres/.test(norm(p));

  const maceioPosts = posts.filter(isMaceio);
  const fotoRuim = (p: any) => !p?.featured_image || /\.(gif)$/i.test(String(p.featured_image));

  // A capa agora é 100% orientada pela atualidade: as matérias antigas continuam
  // disponíveis nas seções abaixo, mas não ocupam mais o carrossel principal.
  const recentes = posts
    .filter((p: any) => !fotoRuim(p))
    .sort((a: any, b: any) => {
      const da = new Date(a?.published_at || a?.created_at || a?.date || 0).getTime();
      const db = new Date(b?.published_at || b?.created_at || b?.date || 0).getTime();
      return db - da;
    });

  const agora = Date.now();
  const formatoData = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const dataPost = (post: any) => new Date(post.published_at || post.date || post.created_at);
  const publicados = recentes.filter((post: any) => post.slug && dataPost(post).getTime() <= agora);
  const hoje = formatoData.format(agora);
  const atuais = publicados.filter((post: any) => formatoData.format(dataPost(post)) === hoje);
  const anteriores = publicados.filter((post: any) => formatoData.format(dataPost(post)) !== hoje);
  const noticias2911 = anteriores.filter((post: any) => formatoData.format(dataPost(post)) === '29/11/2026');

  const toCoverStory = (post: any): CoverStory => ({
    href: '/noticia/' + encodeURIComponent(post.slug),
    title: decodeHtml(String(post.title?.rendered || post.title || '').replace(/<[^>]*>/g, '')),
    excerpt: decodeHtml(String(post.excerpt?.rendered || post.excerpt || '').replace(/<[^>]*>/g, '')),
    category: post.category || 'Notícias',
    date: formatoData.format(dataPost(post)),
    image: post.featured_image,
    credit: post.image_credit,
  });
  const edicaoDezembro03: CoverStory[] = edicao0312.map(({slug, ...story}) => ({...story, href: '/noticia/' + slug}));
  const edicaoDezembro04: CoverStory[] = edicao0412.map(({slug, ...story}) => ({...story, href: '/noticia/' + slug}));
  const edicaoDezembro06: CoverStory[] = edicao0612.map(({slug, ...story}) => ({...story, href: '/noticia/' + slug, date: '06/12/2026'}));
  const edicao06Disponivel = agora >= new Date('2026-12-06T00:00:00-03:00');
  const dataEdicao06 = '06/12/2026';
  const edicaoDezembro05: CoverStory[] = edicao0512.map(({slug, ...story}) => ({...story, href: '/noticia/' + slug}));
  const dataEdicao05 = edicaoDezembro05[0].date;
  const edicao05Disponivel = agora >= new Date('2026-12-05T00:00:00-03:00');
  const dataEdicao04 = edicaoDezembro04[0].date;
  const dataEdicao03 = edicaoDezembro03[0].date;
  const edicao04Disponivel = agora >= new Date('2026-12-04T00:00:00-03:00');
  const edicao03Disponivel = agora >= new Date('2026-12-03T00:00:00-03:00');
  const edicaoEditorial = edicao06Disponivel ? edicaoDezembro06 : edicao05Disponivel ? edicaoDezembro05 : edicao04Disponivel ? edicaoDezembro04 : edicao03Disponivel ? edicaoDezembro03 : [];
  const capaAtual = edicaoEditorial[0]?.date === hoje || (edicaoEditorial.length && !atuais.length)
    ? edicaoEditorial
    : (atuais.length ? atuais : anteriores).slice(0, 5).map(toCoverStory);
  const publicadosNaCapa = new Set(capaAtual.map((story: CoverStory) => story.href));
  const anterioresDaCapa: CoverStory[] = [
    ...(edicao06Disponivel && capaAtual[0]?.date !== dataEdicao06 ? edicaoDezembro06 : []),
    ...(edicao05Disponivel && capaAtual[0]?.date !== dataEdicao05 ? edicaoDezembro05 : []),
    ...(edicao04Disponivel && capaAtual[0]?.date !== dataEdicao04 ? edicaoDezembro04 : []),
    ...(edicao03Disponivel && capaAtual[0]?.date !== dataEdicao03 ? edicaoDezembro03 : []),
    ...anteriores.filter((post: any) => formatoData.format(dataPost(post)) === '02/12/2026')
      .map(toCoverStory).filter((story: CoverStory) => !publicadosNaCapa.has(story.href)),
    {
      href: '/noticia/velorio-eunicio-oliveira-congresso',
      title: 'Familiares e autoridades prestam homenagem a Eunício Oliveira no Congresso',
      category: 'Direto do Congresso', date: '01/12/2026',
      excerpt: 'Hugo Motta esteve no Salão Negro. Veja as fotos da cobertura de Paulo Fayad.',
      image: '/velorio-eunicio/6527.jpg', credit: 'Paulo Fayad / TV Voz de Brasília',
    },
    {
      href: '/noticia/natal-palacio-da-alvorada',
      title: 'Natal no Palácio da Alvorada tem entrada gratuita',
      category: 'Cultura', date: '01/12/2026',
      excerpt: 'Confira a programação da edição de 2026.',
      image: '/images/editorial/palacio-alvorada-arquivo.jpg', credit: 'Jorge Morais / Wikimedia Commons (CC BY-SA 3.0) • arquivo',
    },
    {
      href: 'https://www.voznewsbrasil.com.br/gastronomia/#entre-lagos',
      title: 'Pesque-pague Entre Lagos: um domingo em família',
      category: 'Turismo', date: '29/11/2026',
      excerpt: 'Conheça o pesqueiro e a seleção de hotéis rurais e urbanos.',
      image: '/images/editorial/pesqueiro-entre-lagos.jpg', credit: 'Frame da reportagem da TV Voz de Brasília',
    },
    ...anteriores.filter((post: any) => formatoData.format(dataPost(post)) === '01/12/2026')
      .map(toCoverStory).filter((story: CoverStory) => !publicadosNaCapa.has(story.href)),
  ];
  const categories: { title: string; category: string }[] = [
    { title: 'Política', category: 'politica' }, { title: 'Distrito Federal', category: 'distrito-federal' },
    { title: 'Economia', category: 'economia' }, { title: 'Turismo', category: 'turismo' },
    { title: 'Gastronomia', category: 'gastronomia' }, { title: 'Saúde', category: 'saude' },
    { title: 'Tecnologia', category: 'tecnologia' }, { title: 'Esportes', category: 'esportes' },
    { title: 'Internacional', category: 'internacional' }, { title: 'Cultura', category: 'cultura' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header  />
      <main className="pt-0">
        <GdfCampaignBanner placement="sitewide" />
        <section id="ans-1512" aria-label="Entrevista prevista com o presidente da ANS" className="mx-auto my-5 max-w-[1368px] overflow-hidden rounded-2xl border-2 border-amber-400 bg-slate-900 p-5 text-white shadow-lg"><div className="grid items-center gap-6 lg:grid-cols-2"><div className="mx-auto grid w-full max-w-[320px] grid-cols-2 gap-3"><figure><div className="relative aspect-[144/171] overflow-hidden rounded-lg border border-amber-300 bg-slate-800"><img src="data:image/webp;base64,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" alt="Jornalista Paulo Fayad" style={{display:'block',width:'100%',height:'100%',maxWidth:'100%',objectFit:'contain',objectPosition:'center'}} /></div><figcaption className="mt-2 text-sm font-bold text-amber-200">Paulo Fayad <span className="block text-xs font-normal text-white">Jornalista</span></figcaption></figure><figure><div className="aspect-[144/171] overflow-hidden rounded-lg border border-amber-300 bg-slate-800"><img src="https://www.gov.br/ans/pt-br/arquivos/acesso-a-informacao/institucional/quem-somos/02092025-img_0497_diretor_wadih_3.jpg" alt="Wadih Damous, diretor-presidente da ANS" className="h-full w-full object-contain object-center" /></div><figcaption className="mt-2 text-sm font-bold text-amber-200">Wadih Damous <span className="block text-xs font-normal text-white">Diretor-presidente da ANS</span></figcaption></figure></div><div><p className="text-sm font-bold tracking-wide text-amber-200">AGENDA DE ENTREVISTAS · TERÇA-FEIRA · 15/12/2026</p><h2 className="mt-3 text-3xl font-black leading-tight lg:text-4xl">Paulo Fayad entrevista Wadih Damous, diretor-presidente da ANS</h2><p className="mt-4 text-lg leading-relaxed">Nesta terça-feira, 15 de dezembro de 2026, o jornalista Paulo Fayad tem entrevista prevista com Wadih Damous, diretor-presidente da Agência Nacional de Saúde Suplementar (ANS). A conversa terá como pauta o balanço de 2026 e as perspectivas da saúde suplementar para 2027, incluindo os direitos dos beneficiários, reajustes, acesso a tratamentos e a relação entre os planos de saúde e o SUS.</p><p className="mt-4 font-bold text-amber-200">Acompanhe a cobertura da TV Voz de Brasília.</p></div></div></section>

        <section id="edicao-14122026" aria-label="Edição de 14 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5">
          <div className="mb-4 border-b-2 border-amber-400 pb-3">
            <p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · SEGUNDA-FEIRA · 14/12/2026</p>
            <h2 className="text-3xl font-black text-slate-900">Brasília abre a semana com música, oportunidades e serviços</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {edicao1412.map((story, index) => (
              <article key={story.slug} className="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm">
                <Link href={`/noticia/${story.slug}`} className="block h-full hover:bg-amber-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-700">
                  <img src={story.image} alt={story.title} className="h-56 w-full object-cover" loading={index < 4 ? 'eager' : 'lazy'} />
                  <div className="p-4">
                    <p className="text-right text-xs text-slate-500">{story.credit}</p>
                    <p className="mt-1 text-xs font-bold text-amber-800">{story.category} · 14/12</p>
                    <h3 className="text-2xl font-black text-slate-900">{story.title}</h3>
                    <p className="mt-2 text-justify">{story.lead}</p>
                    <span className="mt-3 block font-bold text-blue-800">Leia a reportagem completa →</span>
                    <p className="mt-3 text-xs text-slate-500">{story.source}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
<section id="edicao-13122026" aria-label="Edição de 13 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5"><div className="mb-4 border-b-2 border-amber-400 pb-3"><p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · DOMINGO · 13/12/2026</p><h2 className="text-3xl font-black text-slate-900">Brasília: Natal, cultura e serviços neste domingo</h2></div><div className="grid grid-cols-1 gap-4 lg:grid-cols-2">{edicao1312.map((story,index)=>(<article key={story.title} className="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm"><img src={story.image} alt={story.title} className="h-56 w-full object-cover"/><div className="p-4"><p className="text-xs text-slate-500">{story.credit}</p><p className="mt-1 text-xs font-bold text-amber-800">{story.category} · 13/12</p><h3 className="text-2xl font-black text-slate-900">{story.title}</h3><p className="mt-2 text-justify">{story.paragraphs[0]}</p><a href={`/noticia/${story.slug}`} className="mt-3 block font-bold text-blue-800">Leia a reportagem completa →</a><p className="mt-3 text-xs text-slate-500">Apuração: {story.source}</p></div></article>))}</div></section>
        
        <section id="edicao-12122026" aria-label="Edição de 12 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5">
          <div className="mb-4 border-b-2 border-amber-400 pb-3">
            <p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · SÁBADO · 12/12/2026</p>
            <h2 className="text-3xl font-black text-slate-900">Fim de semana no Distrito Federal</h2>
          </div>
          <nav aria-label="Dez verticais Voz News" className="mb-5 flex flex-wrap items-center gap-2 rounded-lg bg-slate-900 p-3"><a href="https://www.voznewsbrasil.com.br/" className="rounded border border-amber-400 px-3 py-2 text-xs font-bold text-amber-300">VOZ NEWS BRASIL</a><a href="https://www.voznewsbrasil.com.br/energia/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Energia</a><a href="https://www.voznewsbrasil.com.br/moveis-decoracao/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Casa e Decoração</a><a href="https://www.voznewsbrasil.com.br/poder-justica-cidadania/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Poder e Justiça</a><a href="https://www.voznewsbrasil.com.br/mobilidade/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Mobilidade</a><a href="https://www.voznewsbrasil.com.br/tecnologia-ia-midia/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Tecnologia e IA</a><a href="https://www.voznewsbrasil.com.br/saude-beleza/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Saúde</a><a href="https://www.voznewsbrasil.com.br/economia-negocios-consumo/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Economia e Negócios</a><a href="https://www.voznewsbrasil.com.br/gastronomia/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Turismo e Gastronomia</a><a href="https://www.voznewsbrasil.com.br/educacao-carreiras-cultura/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Educação e Cultura</a><a href="https://www.voznewsbrasil.com.br/estilo-esporte-experiencias/" className="rounded border border-slate-500 px-2 py-2 text-xs font-semibold text-white">Esporte e Estilo</a></nav>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {edicao1212.map((story, index) => (
              <article key={story.slug} className={index === 0 ? 'overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm lg:row-span-4' : 'overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm'}>
                <Link href={'/noticia/' + story.slug} prefetch={false} className={index === 0 ? 'group block' : 'group block sm:flex sm:items-center'}>
                  <figure className={index === 0 ? '' : 'sm:w-1/3 sm:shrink-0'}>
                    <img src={story.image} alt={story.alt} className={index === 0 ? 'aspect-video w-full object-cover' : 'h-40 w-full object-cover sm:h-32'} loading={index < 3 ? 'eager' : 'lazy'} />
                    <figcaption className="px-2 py-1 text-right text-xs text-slate-500">{story.credit}</figcaption>
                  </figure>
                  <div className={index === 0 ? 'p-5' : 'p-3'}>
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-800">{story.category} · 12/12</p>
                    <h3 className={index === 0 ? 'mt-2 text-3xl font-black leading-tight text-slate-900 group-hover:text-green-800 md:text-4xl' : 'mt-1 text-xl font-bold leading-tight text-slate-900 group-hover:text-green-800'}>{story.title}</h3>
                    <p className={index === 0 ? 'mt-3 text-lg leading-relaxed text-slate-700' : 'mt-2 text-sm leading-snug text-slate-700'}>{story.lead}</p>
                    {index === 0 && <strong className="mt-4 block text-sm text-blue-800">Veja a programação e os horários →</strong>}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
        <section id="edicao-11122026" aria-label="Edição de 11 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5">
          <div className="mb-4 border-b-2 border-amber-400 pb-3"><p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · SEXTA-FEIRA · 11/12/2026</p><h2 className="text-3xl font-black text-slate-900">Brasília em pauta: empreendedorismo, serviços e economia</h2></div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {[{"slug":"economia-negocios-consumo","id":"voz1112-0","category":"Empreendedorismo","title":"Sebrae e Congresso colocam pequenos negócios no centro da agenda de 2027","lead":"A agenda de fortalecimento das micro e pequenas empresas ganha importância com a transição tributária, o planejamento de caixa e a capacitação.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10/economia.jpg","source":"Agência Sebrae de Notícias · 08/12","href":"https://www.voznewsbrasil.com.br/economia-negocios-consumo/#voz1112-0"},{"slug":"saude-beleza","id":"voz1112-1","category":"Distrito Federal · Saúde","title":"Celina Leão anuncia mudança no sistema de regulação da saúde do DF","lead":"Nova plataforma pretende integrar a rede pública e reorganizar as filas de consultas, exames e procedimentos.","image":"https://upload.wikimedia.org/wikipedia/commons/3/3c/Deputada_Celina_Le%C3%A3o_%282022%29.jpg","source":"Agência Brasília · 10/12","href":"https://www.voznewsbrasil.com.br/saude-beleza/#voz1112-1"},{"slug":"poder-justica-cidadania","id":"voz1112-2","category":"Poder e Economia","title":"CLDF aprova autorização para transferência do controle do BRB","lead":"A autorização abre caminho para negociação, mas não significa que o banco já tenha sido vendido.","image":"https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg","source":"Agência Brasil · 10/12","href":"https://www.voznewsbrasil.com.br/poder-justica-cidadania/#voz1112-2"},{"slug":"educacao-carreiras-cultura","id":"voz1112-8","category":"Trabalho e renda","title":"DF anuncia 963 vagas de emprego para esta sexta-feira","lead":"Oportunidades atendem profissionais de diferentes níveis de escolaridade.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/educacao.jpg","source":"Agência Brasília · 10/12","href":"https://www.voznewsbrasil.com.br/educacao-carreiras-cultura/#voz1112-8"},{"slug":"economia-negocios-consumo","id":"voz1112-10","category":"Economia","title":"DF prorroga 29 benefícios fiscais de ICMS até 2028","lead":"Medidas abrangem atividades de alimentação, saúde, educação e transporte.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10/economia.jpg","source":"Agência Brasília · 10/12","href":"https://www.voznewsbrasil.com.br/economia-negocios-consumo/#voz1112-10"}].map((story, index) => (
              <article key={story.id} className={`overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm ${index === 0 ? 'lg:row-span-4' : ''}`}>
                <a href={'/noticia/' + story.id} className={`block ${index === 0 ? '' : 'sm:flex sm:items-center'}`}>
                  <figure className={index === 0 ? '' : 'sm:w-1/3 sm:shrink-0'}><img src={story.image} alt={`Imagem ilustrativa de ${story.category}`} className={`w-full object-cover ${index === 0 ? 'h-64 lg:h-80' : 'h-36'}`} loading={index === 0 ? 'eager' : 'lazy'} /><figcaption className="px-2 py-1 text-xs text-slate-500">{story.id === "voz1112-1" ? "Edilson Rodrigues/Agência Senado · foto de arquivo" : "Imagem ilustrativa de arquivo"}</figcaption></figure>
                  <div className="p-4"><p className="text-xs font-bold text-amber-800">{story.category} · 11/12</p><h3 className={`mt-1 font-black leading-tight text-slate-900 ${index === 0 ? 'text-3xl' : 'text-xl'}`}>{story.title}</h3><p className="mt-2 text-justify text-slate-700">{story.lead}</p><p className="mt-2 text-xs text-slate-500">Apuração: {story.source}</p><strong className="mt-2 block text-sm text-blue-800">Leia mais →</strong></div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="edicao-10-12" className="mx-auto max-w-[1400px] px-4 py-5 text-slate-950">
          <h2 id="edicao-10-12" className="border-b-4 border-emerald-800 pb-2 font-serif text-3xl font-bold">Brasília | Edição de 10 de dezembro de 2026</h2>
          <div className="grid gap-5 py-4 md:grid-cols-[1.35fr_1fr]">
            <article><figure className="mb-3"><img src="https://www.agenciabrasilia.df.gov.br/documents/d/guest/10-12-gova-foto-bento-viana-divulgacao-1-jpeg" alt="Aeroporto de Brasília, setor beneficiado pela medida" className="h-64 w-full rounded-lg object-cover" loading="lazy" /><figcaption className="mt-1 text-xs text-slate-600">Foto: Bento Viana/Divulgação</figcaption></figure><small>ECONOMIA</small><h3 className="my-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">DF aprova prorrogação de 29 benefícios de ICMS até 2028</h3><p>Transporte público, alimentação, saúde e educação estão entre os setores contemplados. Na aviação, o incentivo reduz o imposto sobre o querosene para estimular voos internacionais em Brasília.</p></article>
            <div className="grid gap-4"><article><figure className="mb-3"><img src="https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/saude.jpg" alt="Imagem ilustrativa de saúde" className="h-40 w-full rounded-lg object-cover" loading="lazy" /><figcaption className="mt-1 text-xs text-slate-600">Imagem ilustrativa de arquivo</figcaption></figure><small>SAÚDE</small><h3 className="font-serif text-xl font-bold">GDF negocia apoio da FGV e do Einstein para a rede pública</h3><p>A proposta apresentada ao Ministério Público prevê consultorias para a gestão administrativa e a assistência aos pacientes.</p></article>
            <article className="border-t pt-3"><figure className="mb-3"><img src="https://agenciabrasilia.df.gov.br/documents/d/guest/10-12-samu-foto-sandro-araujo-agencia-saude-df2-jpg" alt="Equipamentos do Samu no DF" className="h-40 w-full rounded-lg object-cover" loading="lazy" /><figcaption className="mt-1 text-xs text-slate-600">Foto: Sandro Araújo/Agência Saúde-DF</figcaption></figure><small>BRASÍLIA</small><h3 className="font-serif text-xl font-bold">Eixão do Lazer recebe exposição da Operação Rodovida no domingo</h3><p>Na altura da 108 Norte, o público poderá conhecer equipamentos do Samu e receber orientações sobre socorro.</p></article><article className="border-t pt-3"><a className="flex items-start gap-3" href="/noticia/celina-gdf-saude-credito-inas-25-novembro-2026"><img className="h-20 w-20 shrink-0 rounded object-cover object-top" src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Deputada_Celina_Le%C3%A3o_%282022%29.jpg" alt="Celina Leão, foto de arquivo" /><div><small>ARQUIVO · 25/11</small><h3 className="font-serif text-xl font-bold">Celina Leão e o financiamento do GDF Saúde</h3><small>Foto: Edilson Rodrigues/Agência Senado</small></div></a></article>
<article className="border-t pt-3"><a className="flex items-start gap-3" href="/noticia/lula-ajuste-fiscal-orcamento-25-novembro-2026"><img className="h-20 w-20 shrink-0 rounded object-cover object-top" src="https://upload.wikimedia.org/wikipedia/commons/4/40/Foto_oficial_de_Luiz_In%C3%A1cio_Lula_da_Silva_%28estreita%29.jpg" alt="Lula, foto de arquivo" /><div><small>ARQUIVO · 25/11</small><h3 className="font-serif text-xl font-bold">Após sanção de Lula, governo libera R$ 3,43 bilhões do orçamento</h3><small>Foto: Ricardo Stuckert/PR</small></div></a></article></div>
          </div><p className="text-xs text-slate-600">Fonte: Agência Brasília, 10 de dezembro de 2026.</p>
        </section>
        <CoverSponsors />
        <section aria-labelledby="edicao-09-12" className="bg-white py-6 text-slate-900">
          <div className="mx-auto max-w-[1400px] px-4">
            <h2 id="edicao-09-12" className="mb-5 border-b-4 border-emerald-800 pb-3 font-serif text-2xl font-bold">Brasília | Edição de 9 de dezembro de 2026</h2>
            <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
              {edicaoBrasilia09.map((story, index) => (
                <article key={story.slug} className={`border-b border-slate-300 pb-4 ${index === 0 ? "md:col-span-2 lg:row-span-2" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={story.image} alt={story.href ? "Orquestra de Bandolins de Brasília, por Gabriel Migão" : `Imagem ilustrativa de ${story.category}`} className={`w-full object-cover ${index === 0 ? "aspect-[16/10]" : "aspect-video"}`} loading={index === 0 ? "eager" : "lazy"} />
                  <div className="pt-3">
                    <p className="mb-1 text-xs font-semibold text-blue-800">{story.category} · {story.date}</p>
                    <h3 className={`mb-2 font-serif font-bold leading-tight ${index === 0 ? "text-3xl lg:text-5xl" : "text-xl"}`}>{story.title}</h3>
                    <p className="mb-2 text-sm leading-relaxed">{story.lead}</p>
                    {story.href ? <a href={story.href} className="font-semibold text-blue-800">Leia a reportagem e veja o serviço</a> : (<details className="text-sm">
                      <summary className="cursor-pointer font-semibold text-blue-800">Leia mais</summary>
                      <p className="mt-2">{story.context}</p>
                      <p className="mt-2 text-xs text-slate-600">Apuração: {story.source}. Imagem ilustrativa.</p>
                    </details>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="edicao-08-12" className="bg-slate-50 py-6 text-slate-900">
          <div className="mx-auto max-w-[1400px] px-4">
            <h2 id="edicao-08-12" className="mb-4 text-2xl font-bold">Brasília | Edição de 8 de dezembro de 2026</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {edicaoBrasilia08.map((story) => (
                <article key={story.slug} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={story.image} alt={`Imagem ilustrativa de ${story.category}`} className="h-36 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <p className="mb-1 text-xs font-semibold text-blue-800">{story.category} · {story.date}</p>
                    <h3 className="mb-2 text-lg font-bold leading-tight">{story.title}</h3>
                    <p className="mb-2 text-sm leading-relaxed">{story.lead}</p>
                    <details className="text-sm">
                      <summary className="cursor-pointer font-semibold text-blue-800">Leia mais</summary>
                      <p className="mt-2">{story.context}</p>
                      <p className="mt-2 text-xs text-slate-600">Apuração: {story.source}. Imagem ilustrativa.</p>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {!atuais.length && <EditorialCover stories={capaAtual} date={capaAtual[0]?.date} isToday={capaAtual[0]?.date === hoje} />}

        <PreviousCover stories={anterioresDaCapa} />
        <div className="mx-auto max-w-[1400px] px-4 pb-5 sm:px-6 lg:w-full"><aside id="charges" className="max-w-md rounded-xl border border-slate-200 bg-white p-3"><a href="/charges" className="mb-3 block border-b border-slate-200 pb-2 text-lg font-black text-slate-950">CHARGES →</a><div className="grid grid-cols-2 gap-3"><a href="/charges#charge-trabuco-2026-11-27" aria-label="Assistir à charge de Trabuco" className="block"><video src="https://static.metricool.com/planner/202611/6885599-file-16867010696485176087.mp4#t=0.5" preload="metadata" muted playsInline className="pointer-events-none aspect-video w-full rounded bg-slate-100 object-contain"/><span className="block text-xs font-bold text-slate-800">▶ Trabuco</span><span className="sr-only">Trabuco</span></a><a href="/charges#charge-caixa-brb-2026-11-27" aria-label="Assistir à charge Caixa e BRB" className="relative block"><video src="https://static.metricool.com/planner/202611/6885599-file-16205665926275444574.mp4#t=0.5" preload="metadata" muted playsInline className="pointer-events-none aspect-video w-full rounded bg-slate-100 object-contain"/><span aria-hidden="true" className="absolute inset-0 grid place-items-center text-2xl text-white drop-shadow">▶</span><span className="sr-only">Caixa e BRB</span></a></div><a href="/charges" className="mt-3 block text-xs font-bold text-blue-800">Ver todas as charges</a></aside></div>
<section aria-label="Agendas públicas" className="mx-auto max-w-[1400px] px-4 pb-4"><div className="grid max-w-[856px] grid-cols-1 items-start gap-3 sm:grid-cols-2"><div id="agenda-governadora">
          <details className="group w-full max-w-[420px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-white" aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/></svg></span>
              <span className="min-w-0 flex-1"><span className="block text-base font-extrabold leading-snug">Agenda da governadora Celina Leão</span><a className="mt-1 block text-xs font-semibold text-blue-800 underline" href="https://www.df.gov.br/agenda-do-governador" target="_blank" rel="noopener noreferrer">Acessar agenda oficial ↗</a></span>
              <span className="shrink-0 text-xl text-blue-900 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
            </summary>
            <div className="border-t border-slate-200 p-4 text-sm leading-relaxed"><p className="font-semibold text-slate-600">Domingo, 6 de dezembro de 2026</p><p className="mt-2">O calendário oficial está disponível no link abaixo. Os compromissos do dia não puderam ser confirmados nesta consulta.</p><a className="mt-3 inline-block rounded-lg bg-blue-900 px-4 py-3 font-bold text-white" href="https://www.df.gov.br/agenda-do-governador" target="_blank" rel="noopener noreferrer">Consultar agenda oficial →</a><p className="mt-3 text-xs text-slate-500">Consulta: 06/12/2026.</p></div>
          </details>
        </div><div id="agenda-presidente">
          <details className="group w-full max-w-[420px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-900 text-white" aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/></svg></span>
              <span className="min-w-0 flex-1"><span className="block text-base font-extrabold leading-snug">Agenda do presidente Lula</span><a className="mt-1 block text-xs font-semibold text-blue-800 underline" href="https://www.gov.br/planalto/pt-br/acompanhe-o-planalto/agenda-do-presidente-da-republica-lula" target="_blank" rel="noopener noreferrer">Acessar agenda oficial ↗</a></span>
              <span className="shrink-0 text-xl text-blue-900 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
            </summary>
            <div className="border-t border-slate-200 p-4 text-sm leading-relaxed"><p className="font-semibold text-slate-600">Sexta-feira, 4 de dezembro de 2026</p><p className="mt-2">Os compromissos do dia não puderam ser confirmados nesta consulta.</p><a className="mt-3 inline-block rounded-lg bg-blue-900 px-4 py-3 font-bold text-white" href="https://www.gov.br/planalto/pt-br/acompanhe-o-planalto/agenda-do-presidente-da-republica-lula" target="_blank" rel="noopener noreferrer">Consultar agenda oficial →</a><p className="mt-3 text-xs text-slate-500">Consulta: 06/12/2026.</p></div>
          </details>
        </div></div></section>
        <section id="boletim-3011-agendas" aria-label="Boletim de 30 de novembro" className="mx-auto max-w-[1400px] px-4 py-6"><p className="text-sm font-bold uppercase tracking-widest text-blue-800">Segunda-feira, 30 de novembro de 2026</p><h2 className="mb-5 mt-2 border-b-2 border-amber-500 pb-3 text-3xl font-black text-slate-950">Notícias de 30/11/2026</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[{"slug":"df-feriado-servicos-3011","tag":"Distrito Federal","title":"Feriado no DF: saiba como ficam os serviços públicos nesta segunda-feira","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/saude-foto-tony-oliveira-3-jpg-1","credit":"Tony Oliveira/Agência Brasília","desc":"O feriado do Dia do Evangélico, nesta segunda-feira (30), altera o atendimento de serviços públicos no Distrito Federal.","date":"26/11/2026"},{"slug":"df-mulher-cursos-3011","tag":"Educação e trabalho","title":"Último dia: DF oferece 165 vagas gratuitas para qualificação de mulheres","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/26-11-sedet-df-jpeg","credit":"Divulgação/Sedet-DF","desc":"Termina nesta segunda-feira (30) o prazo de inscrição para 165 vagas da Jornada da Mulher Trabalhadora.","date":"26/11/2026, atualização 29/11"},{"slug":"df-adasa-chuvas-3011","tag":"Meio ambiente","title":"Adasa amplia monitoramento de chuvas para 80 estações no Distrito Federal","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/dentro-4-33-jpg","credit":"Lúcio Bernardo Jr./Agência Brasília","desc":"A rede de monitoramento de chuvas da Adasa passou de 42 para 80 estações automáticas.","date":"27/11/2026, atualização 30/11"},{"slug":"df-santa-luzia-infraestrutura-3011","tag":"Distrito Federal","title":"Santa Luzia recebe investimentos em água, esgoto e iluminação","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/dentro-95-jpg-1","credit":"Paulo H. Carvalho/Agência Brasília","desc":"A região de Santa Luzia, na Cidade Estrutural, está recebendo intervenções de infraestrutura que ultrapassam R$ 100 milhões, segundo o GDF.","date":"29/11/2026"},{"slug":"df-planaltina-esporte-3011","tag":"Esporte","title":"Campo sintético no Jardim Roriz abre novas perspectivas para o esporte em Planaltina","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/complexo-esportivo-jardim-roriz-jpg","credit":"Matheus Borges/Agência Brasília","desc":"O Jardim Roriz, em Planaltina, recebeu um campo de grama sintética de três mil metros quadrados.","date":"28/11/2026"},{"slug":"df-viva-flor-protecao-3011","tag":"Justiça e cidadania","title":"Doze delegacias do DF oferecem acesso emergencial ao Viva Flor","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/img_9387-jpeg","credit":"Divulgação/SSP-DF","desc":"O programa Viva Flor permite acesso emergencial à proteção em 12 delegacias do DF.","date":"28/11/2026"},{"slug":"df-mobilizacao-mulheres-3011","tag":"Cidadania","title":"Parque da Cidade recebe mobilização pelo fim da violência contra mulheres","img":"https://www.agenciabrasilia.df.gov.br/documents/d/guest/29-11-foto-divulgacao-smdf3-jpeg","credit":"Divulgação/SMDF","desc":"O Parque da Cidade recebeu no domingo (29) a nona caminhada pelo fim da violência contra mulheres e meninas.","date":"29/11/2026"},{"slug":"br-igualdade-racial-planalto-3011","tag":"Política","title":"Planalto prevê ato pela igualdade racial e direitos quilombolas nesta segunda","img":"https://www.gov.br/mda/pt-br/noticias/2026/11/presidente-lula-apresenta-avancos-na-promocao-da-igualdade-racial-e-na-garantia-dos-direitos-quilombolas/aviso-de-pauta-pr.jpeg/@@images/54765e15-5fc9-4aa1-a44c-881eb8f719b1.jpeg","credit":"Divulgação/Presidência da República — aviso de pauta","desc":"O presidente Lula tem agenda prevista para as 15h desta segunda-feira no Palácio do Planalto.","date":"27/11/2026"},{"slug":"br-caged-outubro-3011","tag":"Economia","title":"Emprego formal: dados de outubro do Novo Caged serão divulgados nesta segunda","img":"https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/novembro/dados-do-novo-caged-de-outubro-serao-apresentados-na-segunda-feira-30/aviso_de_pauta_-1-1.png/@@images/29496683-480f-483b-a351-d9fa46aaa369.png","credit":"Divulgação/MTE — aviso de pauta","desc":"O Ministério do Trabalho e Emprego prevê divulgar nesta segunda-feira os dados de outubro do Novo Caged.","date":"26/11/2026"},{"slug":"br-decimo-terceiro-3011","tag":"Economia","title":"13º salário: primeira parcela tem prazo final nesta segunda-feira","img":"https://imagens.ebc.com.br/4P-VtXE2lw6Vg8Y9BMYQkhtspBM=/1170x700/smart/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/2026/07/10/_raf1006_1.jpg?itok=32-EEN3-","credit":"Rafa Neddermeyer/Agência Brasil — arquivo","desc":"Empregadores têm até esta segunda-feira, 30 de novembro, para pagar a primeira parcela do 13º salário aos trabalhadores que têm direito.","date":"24/11/2026"},{"slug":"br-alcantara-tecnologia-3011","tag":"Tecnologia","title":"Alcântara conclui lançamento comercial de foguete sul-coreano","img":"https://imagens.ebc.com.br/i6T3j3xXCS0h1OqZyVRODjl0tos=/1170x700/smart/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/2026/11/29/fab_conclui_lancamento_comercial_em_alcantara.jpg?itok=Z_bHeTpe","credit":"FAB/Divulgação","desc":"O Centro de Lançamento de Alcântara, no Maranhão, concluiu no domingo uma operação comercial com foguete suborbital da empresa sul-coreana Innospace.","date":"29/11/2026"},{"slug":"br-lula-educacao-3011","tag":"Educação","title":"Lula reafirma compromisso com educação pública durante agenda esportiva em Brasília","img":"https://imagens.ebc.com.br/_zBVPg3qlnE1l6Dy8_ts1X1_ojw=/1170x700/smart/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/2026/11/29/pzzb1795.jpg?itok=m9Fid7zD","credit":"Fabio Rodrigues-Pozzebom/Agência Brasil","desc":"Lula participou no domingo de uma caminhada promovida pelo Ministério da Educação na Esplanada.","date":"29/11/2026"}].map(n=><article key={n.slug} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><a href={'/noticia/'+n.slug} className="block"><figure className="relative bg-slate-100"><img src={n.img} alt={n.title} loading="lazy" className="block aspect-video w-full object-contain"/><figcaption className="absolute right-1 top-2 bg-black/75 px-1 py-1 text-[9px] text-white [writing-mode:vertical-rl]">{n.credit}</figcaption></figure><div className="p-4"><p className="text-xs font-bold uppercase text-blue-800">{n.tag}</p><h3 className="mt-2 text-xl font-black leading-tight text-slate-950">{n.title}</h3><p className="mt-2 text-sm text-slate-700">{n.desc}</p></div></a></article>)}</div></section>
        <section aria-label="Especial de 30 de novembro" className="mx-auto max-w-[1400px] px-4 py-5"><p className="text-sm font-bold uppercase tracking-widest text-blue-800">Edição de 30 de novembro de 2026</p><h2 className="mb-4 mt-2 border-b-2 border-amber-500 pb-2 text-3xl font-black text-slate-950">FUNAI, Cidades e Cidadania</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[{"slug":"funai-balanco-cnpi-30-novembro-2026","tag":"FUNAI","title":"Lucia Baré coloca demarcação e participação indígena no centro do debate nacional","img":"https://www.gov.br/funai/pt-br/assuntos/noticias/2026/funai-reforca-avancos-no-processo-demarcatorio-e-participacao-indigena-na-gestao-2023-2026-durante-reuniao-do-conselho-nacional-de-politica-indigenista/whatsapp-image-2026-11-27-at-11-56-15.jpeg/@@images/image-1600-8df655d67c6edc6994a60ff58f6f4a8f.jpeg","credit":"Mário Vilela/Funai","desc":"A presidenta da Fundação Nacional dos Povos Indígenas, Lucia Alberta Baré, apresentou em Brasília pontos centrais da atuação institucional na oitava reunião ordinária do Conselho Nacional de Política Indigenista, realizada em 26 e 27 de novembro.","date":"27/11/2026"},{"slug":"funai-reservas-noroeste-brasilia-30-novembro-2026","tag":"Distrito Federal","title":"Brasília: Funai avança na regularização de duas reservas indígenas no Noroeste","img":"https://www.gov.br/funai/pt-br/assuntos/noticias/2026/funai-assina-projetos-de-utilizacao-de-imovel-da-uniao-para-criacao-de-duas-reservas-no-setor-noroeste-em-brasilia/noroeste-foto_mariovilela-funai_25.jpg/@@images/image-1232-414c26f9adb075e8fc73b75fb759da28.jpeg","credit":"Mário Vilela/Funai","desc":"A Funai assinou em 26 de novembro dois projetos de utilização de imóveis federais destinados a comunidades indígenas do Setor Noroeste, no Distrito Federal.","date":"27/11/2026"},{"slug":"vladimir-lima-habitacao-30-novembro-2026","tag":"Ministério das Cidades","title":"Vladimir Lima defende política habitacional permanente e integração entre União e municípios","img":"https://www.gov.br/cidades/pt-br/assuntos/noticias-1/noticia-mcid-n-2429/039a5505.jpg/@@images/83d128c5-440f-4b59-85ff-c9a7a2ec144d.jpeg","credit":"Marcelo Camará/Ministério das Cidades","desc":"O ministro das Cidades, Vladimir Lima, defendeu em Brasília a continuidade das políticas habitacionais durante o encerramento do 74º Fórum Nacional de Habitação de Interesse Social, em 26 de novembro.","date":"27/11/2026"},{"slug":"wellington-dias-seguranca-alimentar-30-novembro-2026","tag":"Desenvolvimento Social","title":"Wellington Dias aponta integração entre alimentação, trabalho e renda no combate à fome","img":"https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/em-belem-wellington-dias-destaca-integracao-de-politicas-publicas-no-combate-a-fome/fotos-roberta-aline-mds/@@images/36f7f87c-8694-4c45-ae8f-dfba5c0d2988.jpeg","credit":"Roberta Aline/MDS","desc":"O ministro Wellington Dias visitou em 27 de novembro o restaurante Prato Popular, no bairro Marambaia, em Belém.","date":"27/11/2026"},{"slug":"direitos-humanos-protecao-liderancas-30-novembro-2026","tag":"Direitos Humanos e Cidadania","title":"Proteção de lideranças indígenas mobiliza Ministério dos Direitos Humanos e da Cidadania","img":"https://www.gov.br/mdh/pt-br/assuntos/noticias/2026/novembro/mdhc-recebe-liderancas-indigenas-da-bahia-e-do-para-para-tratar-de-medidas-de-protecao-e-defesa-de-direitos-humanos/55675435666_b3e4ee6d1b_k.jpg/@@images/797b6d24-d5ab-44a2-b7fb-de1411c907c0.jpeg","credit":"Samuel Batista/MDHC","desc":"O Ministério dos Direitos Humanos e da Cidadania recebeu lideranças indígenas da Bahia e do Pará em Brasília no dia 26 de novembro.","date":"27/11/2026"}].map((n)=><a key={n.slug} href={'/noticia/'+n.slug} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><figure className="relative bg-slate-100"><img src={n.img} alt={n.title} className="block aspect-video w-full object-contain" loading="eager"/><figcaption className="absolute right-1 top-2 bg-black/75 p-1 text-[9px] text-white [writing-mode:vertical-rl]">{n.credit}</figcaption></figure><div className="p-4"><p className="text-xs font-bold uppercase text-blue-800">{n.tag} · fato de {n.date}</p><h3 className="mt-2 text-xl font-black leading-tight text-slate-950">{n.title}</h3><p className="mt-2 text-sm text-slate-700">{n.desc}</p></div></a>)}</div></section>
        <section id="noticias-2911" aria-labelledby="titulo-noticias-2911" className="mx-auto max-w-[1400px] px-4 py-6">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-800">Domingo, 29 de novembro de 2026</p>
          <h2 id="titulo-noticias-2911" className="mb-5 mt-2 border-b-2 border-amber-500 pb-3 text-3xl font-black text-slate-950">Notícias de 29/11/2026</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {noticias2911.map((post: any) => (
              <a key={post.slug} href={'/noticia/' + encodeURIComponent(post.slug)} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-lg">
                <figure className="relative bg-slate-100">
                  <img src={post.featured_image} alt="" className="block aspect-video w-full object-contain" loading="lazy" />
                  {post.image_credit && <figcaption className="absolute right-1 top-2 bg-black/75 p-1 text-[9px] text-white [writing-mode:vertical-rl]">{post.image_credit}</figcaption>}
                </figure>
                <div className="p-4">
                  <p className="text-xs font-bold uppercase text-blue-800">{post.category}</p>
                  <h3 className="mt-2 text-xl font-black leading-tight text-slate-950">{decodeHtml(post.title.rendered)}</h3>
                  <p className="mt-2 text-sm text-slate-700">{decodeHtml(post.excerpt.rendered)}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section aria-label="Entrevista com Henrique Bertolazzi" className="mx-auto max-w-[1400px] px-4 py-5"><article className="grid overflow-hidden rounded-2xl bg-slate-950 text-white shadow-xl md:grid-cols-2"><a href="https://www.youtube.com/watch?v=rJ9fTOX_9b0" target="_blank" rel="noopener noreferrer" className="group relative block min-h-[260px] bg-black" aria-label="Assistir à entrevista com Henrique Bertolazzi no YouTube"><img src="https://i.ytimg.com/vi/rJ9fTOX_9b0/hqdefault.jpg" alt="Entrevista com Henrique Bertolazzi — TV Voz de Brasília" className="h-full min-h-[260px] w-full object-contain" loading="lazy" /><span className="absolute inset-0 flex items-center justify-center bg-black/10"><span className="rounded-full bg-red-600 px-6 py-4 text-xl font-black text-white shadow-lg transition-transform group-hover:scale-105">▶ Assistir à entrevista</span></span></a><div className="p-8"><p className="font-bold text-amber-300">ENTREVISTA ESPECIAL · ACERVO TV VOZ</p><h2 className="mt-3 text-3xl font-black">Henrique Bertolazzi | Bontempo Móveis</h2><p className="mt-4">Entrevista concedida a Paulo Fayad, publicada em 31 de março de 2024 no canal TV Voz de Brasília.</p><a className="mt-5 inline-block rounded bg-amber-300 px-5 py-3 font-bold text-slate-950" href="https://www.youtube.com/watch?v=rJ9fTOX_9b0">Assistir no YouTube</a><a className="mt-4 block text-amber-200 underline" href="https://www.bontempo.com.br/">Conheça a Bontempo</a></div></article></section>
        <ClubePermutasConvite />
        <section className="mx-auto max-w-[1400px] px-4 pt-4" aria-label="Conheça a XELVYA AI">
          <a href="/xelvya" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-200 bg-gradient-to-r from-indigo-950 to-violet-800 p-5 text-white shadow-md hover:shadow-lg">
            <div><span className="text-xs font-bold uppercase tracking-widest text-indigo-200">Tecnologia e inteligência artificial</span><h2 className="mt-1 text-2xl font-black">XELVYA AI • Inteligência ao seu lado</h2><p className="mt-1 text-sm text-indigo-100">Conheça a nossa IA em português — pronuncia-se Xél-via.</p></div>
            <span className="rounded-lg bg-white px-5 py-3 font-bold text-indigo-950">Conhecer a XELVYA</span>
          </a>
        </section>
        <details className="mx-auto max-w-[1400px] px-4 py-4"><summary className="cursor-pointer font-bold">Destaques anteriores</summary><BrasiliaHighlights /><Cop31Highlights /></details>


        <section className="mx-auto max-w-[1400px] px-4 pt-7" aria-label="Arquivo de notícias verificadas de 18 de novembro de 2026">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-3xl font-black text-slate-900">Arquivo recente — 18/11/2026</h2>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">Edição de quarta-feira · 5 reportagens</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {[{"title":"Aliança Global contra a Fome e a Pobreza celebra dois anos em Roma","tag":"Cidadania","image":"https://www.gov.br/secom/en/latest-news/2024/12/2024-a-year-that-consolidated-economic-social-geopolitical-progress/2024_08_g20.jpeg/@@images/6f45d15b-872b-4523-99bc-60c4590c4b9f.jpeg","alt":"Fotografia de arquivo do lançamento da Aliança Global contra a Fome e a Pobreza, no G20 de 2024","caption":"Foto de arquivo: encontro do G20 no Rio de Janeiro, em 2024","source":"Secretaria de Comunicação Social da Presidência","url":"https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/11/alianca-global-contra-a-fome-e-a-pobreza-completa-dois-anos-e-lanca-a-campanha-corrida-ate-2030/","body":["Em 18 de novembro de 2026, a Aliança Global contra a Fome e a Pobreza marcou seu segundo aniversário com um encontro de alto nível na sede da FAO, em Roma. A iniciativa foi lançada em 2024, durante a presidência brasileira do G20.","Copresidido por Brasil e Espanha, o encontro reuniu representantes de governos e organismos internacionais para discutir resultados de políticas sociais e caminhos para acelerar o combate à fome e à pobreza até 2030.","Na agenda, a campanha internacional Corrida até 2030 destaca a mobilização de recursos, assistência técnica e parcerias entre os países. Segundo a Secretaria de Comunicação Social da Presidência, a Aliança soma 225 membros.","O desafio, a partir de agora, é transformar compromissos internacionais em medidas verificáveis de proteção social, segurança alimentar e melhoria das condições de vida."]},{"title":"Cidades recebem só 1,2% do financiamento climático para adaptação, diz CNI","tag":"Meio ambiente","image":"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85","alt":"Imagem ilustrativa de edifícios e infraestrutura urbana","caption":"Imagem ilustrativa: infraestrutura urbana e adaptação climática","source":"CNI / Brasil 61","url":"https://brasil61.com/n/cidades-recebem-apenas-1-2-do-financiamento-climatico-destinado-a-adaptacao-aponta-estudo-da-cni-pind264845","body":["Estudo da Confederação Nacional da Indústria divulgado durante a COP31 aponta que apenas 1,2% do financiamento climático urbano global é destinado a medidas de adaptação aos impactos das mudanças climáticas.","O levantamento calcula que aproximadamente US$ 10 bilhões, de um total anual de US$ 831 bilhões, são direcionados à adaptação, apesar da exposição crescente das cidades a eventos climáticos extremos.","Apresentado em 16 de novembro, em Antália, na Turquia, o relatório Cidades Resilientes, Infraestrutura e Água reúne dados sobre vulnerabilidades urbanas e possibilidades de investimento.","Para o Brasil, a discussão envolve saneamento, planejamento urbano, proteção de moradores em áreas de risco e a capacidade de financiar obras de infraestrutura resiliente."]},{"title":"Canadá anuncia aporte ao Fundo Florestas Tropicais para Sempre","tag":"Meio ambiente","image":"https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85","alt":"Imagem ilustrativa de floresta preservada","caption":"Imagem ilustrativa: conservação de florestas tropicais","source":"Ministérios do Meio Ambiente, Fazenda e Relações Exteriores","url":"https://www.gov.br/mma/pt-br/noticias/anuncio-de-investimento-do-canada-no-fundo-florestas-tropicais-para-sempre-tfff-nota-conjunta-mre-mma-mf","body":["O governo brasileiro divulgou nota conjunta sobre um compromisso inicial de 560 milhões de dólares canadenses, aproximadamente US$ 400 milhões, do Canadá com o Fundo Florestas Tropicais para Sempre (TFFF).","O aporte está previsto para ocorrer ao longo de quatro anos. O anúncio foi feito em 15 de novembro, durante reunião entre o presidente Luiz Inácio Lula da Silva e o primeiro-ministro Mark Carney, em Manila.","A nota publicada em 17 de novembro destaca também novos compromissos filantrópicos anunciados durante a COP31, que se somam ao esforço internacional para financiar a conservação florestal.","O objetivo do mecanismo é estabelecer uma fonte duradoura de recursos para apoiar países que preservam suas florestas tropicais, tema que permanece na agenda internacional desta quarta-feira."]},{"title":"Missão comercial no Paraguai e na Argentina projeta até US$ 2 milhões em negócios","tag":"Economia","image":"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&q=85","alt":"Imagem ilustrativa de logística, contêineres e comércio exterior","caption":"Imagem ilustrativa: comércio exterior e logística","source":"Brasil 61 / CECIEx / ApexBrasil","url":"https://brasil61.com/n/missao-comercial-paraguai-e-argentina-pode-gerar-us-2-mi-para-empresas-brasileiras-nos-proximos-meses-presidente-da-acsp-defende-ampliacao-do-comercio-regional-cacb260288.amp","body":["Empresas brasileiras participam de uma missão comercial organizada pelo CECIEx e pela ApexBrasil para ampliar os negócios com Paraguai e Argentina. Os organizadores estimam potencial de até US$ 2 milhões em negociações nos próximos meses.","A agenda é realizada por meio do projeto Brazilian Suppliers, com apoio da São Paulo Chamber of Commerce, vinculada à Associação Comercial de São Paulo.","Após compromissos em Assunção, a missão segue para encontros em Buenos Aires, com rodadas comerciais previstas para 19 de novembro e visitas técnicas no dia seguinte.","A iniciativa busca aproximar exportadores brasileiros de compradores locais e identificar oportunidades para empresas interessadas em ampliar sua presença no mercado sul-americano."]},{"title":"Guia gratuito para mulheres empreendedoras será lançado em 19 de novembro","tag":"Negócios","image":"https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000&q=85","alt":"Imagem ilustrativa de profissionais em reunião de negócios","caption":"Imagem ilustrativa: planejamento e empreendedorismo","source":"Brasil 61 / CMEC","url":"https://brasil61.com/noticias/mais-acessadas","body":["O Conselho Nacional da Mulher Empreendedora e da Cultura (CMEC) prepara para 19 de novembro o lançamento de um guia digital gratuito para apoiar mulheres na organização e na gestão de seus negócios.","Segundo material divulgado nesta quarta-feira, o e-book reúne 67 páginas de orientações práticas sobre custos, precificação, planejamento financeiro e estruturação de empreendimentos.","A publicação é voltada a empreendedoras que buscam transformar ideias em operações sustentáveis e aprimorar os controles financeiros de suas atividades.","O conteúdo também chama atenção para os desafios enfrentados por mulheres no acesso a crédito e em decisões de investimento, temas importantes para a expansão de pequenos negócios."]}].map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img src={item.image} alt={item.alt} className="h-56 w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <p className="mb-1 text-xs text-slate-500">{item.caption}</p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wide text-emerald-700">{item.tag} · 18/11/2026</p>
                  <h3 className="mt-2 text-xl font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{item.body[0]}</p>
                  <details className="mt-3">
                    <summary className="cursor-pointer font-bold text-emerald-700">Ler reportagem completa</summary>
                    <div className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
                      {item.body.slice(1).map((paragrafo, indice) => <p key={indice}>{paragrafo}</p>)}
                    </div>
                  </details>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs font-semibold text-sky-800 underline">
                    Fonte: {item.source}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <DetranCampaignBanner />
        <section className="mx-auto max-w-[1400px] px-4 pt-7 pb-4" aria-label="Entrevistas autorais da TV Voz de Brasília">
          <div className="mb-5 rounded-2xl bg-slate-900 p-7 text-white">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-300">Jornalismo e conteúdo original</p>
            <h2 className="mt-2 text-3xl font-black md:text-5xl">Brasília em pauta. O Brasil em destaque.</h2>
            <p className="mt-3 max-w-3xl text-lg text-slate-200">Jornalismo independente, grandes conversas e cobertura dos assuntos que movimentam o país.</p>
            <a href="/entrevistas" className="mt-5 inline-block rounded-lg bg-amber-400 px-5 py-3 font-bold text-slate-950">Conheça nossas conversas</a>
          </div>
          <InterviewsSection posts={interviews} />
        </section>
        <div className="w-full bg-[#020617] py-4">
          <div className="mx-auto max-w-[1200px] px-4">
            <img
              src="https://cdn.creativeclaw.co/u/d4de7256/images/b00ab739-9a74-4feb-87f8-859e585a4a0e.png"
              alt="Anuário Brasileiro 25 Anos — 1 milhão de exemplares, mil páginas e espaço para sua logomarca"
              className="mx-auto block h-auto w-full rounded-xl shadow-lg"
              loading="eager"
            />
          </div>
        </div>
        <div className="bg-white pt-8"><div className="max-w-[1400px] mx-auto px-4">{atuais.length > 0 ? null : <div className="rounded-xl border border-slate-200 bg-slate-50 p-5"><h2 className="text-xl font-bold text-slate-900">Arquivo jornalístico preservado</h2><p className="text-slate-600">As reportagens de datas anteriores continuam disponíveis nas editorias e no acervo. Ainda não há outras matérias recentes confirmadas nesta faixa. Consulte o arquivo jornalístico abaixo.</p></div>}</div></div>
        <div className="mt-4"><PremiumBanner variant={0} /></div>
        <div className="mt-6"><SponsorBanner sponsor="visao" /></div>
        <ViralStrip />
        {atuais.length > 0 && <MosaicHighlights posts={atuais} />}


        <div className="mt-6 mb-2">
          <PremiumBanner variant={3} />
        </div>

        <div className="mt-4 mb-2">
          <SponsorBanner sponsor="lunardi" />
        </div>

<details className="mx-auto max-w-[1400px] px-4 py-4"><summary className="cursor-pointer text-lg font-bold text-slate-900">Edições anteriores — 27 e 25 de novembro</summary><section id="boletim-gdf-brasil-2711" className="mx-auto max-w-[1400px] px-4 py-6" aria-label="Notícias GDF e Governo Federal"><div className="mb-5 border-b-2 border-amber-500 pb-3"><h2 className="text-2xl font-black text-slate-950">BRASÍLIA E BRASIL</h2><p className="text-sm text-slate-600">Edição de 27 de novembro de 2026</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{boletim2711.map(n=><a key={n.slug} href={'/noticia/boletim-2711/'+n.slug} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"><figure className="relative overflow-hidden bg-slate-100"><img src={n.image} alt={n.title} className="block aspect-video w-full object-cover" loading="eager" decoding="async"/><figcaption className="absolute right-1 top-2 rounded bg-black/75 p-1 text-[9px] leading-none text-white [writing-mode:vertical-rl]">{n.credit}</figcaption></figure><div className="p-4"><p className="text-xs font-bold uppercase text-blue-800">{n.category} · {n.date}</p><h3 className="mt-2 text-xl font-black leading-tight text-slate-950 group-hover:underline">{n.title}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{n.paragraphs[0]}</p><p className="mt-3 text-sm font-bold text-blue-800">LER REPORTAGEM COMPLETA →</p></div></a>)}</div></section>

        

        {/* Edição de 25/11/2026; fotos documentais de arquivo identificadas */}
        <section aria-label="Destaques de 25 de novembro" className="mx-auto max-w-[1400px] px-4 pt-5 pb-6">
          <div className="mb-5 border-b-2 border-amber-500 pb-3"><h2 className="text-2xl font-extrabold text-slate-950">BRASÍLIA E BRASIL</h2></div>
          <div className="grid gap-5 md:grid-cols-2">
            <a href="/noticia/celina-gdf-saude-credito-inas-25-novembro-2026" className="group block overflow-hidden rounded-2xl bg-white shadow-xl border border-slate-200 transition-shadow hover:shadow-2xl">
              <img className="h-64 w-full object-contain bg-slate-100" src="https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg" alt="Edifício da CLDF em fotografia documental de arquivo" referrerPolicy="no-referrer" />
              <div className="p-5"><p className="text-xs font-black tracking-widest text-red-700">DISTRITO FEDERAL · 25/11/2026</p><h3 className="mt-2 text-2xl font-black text-slate-950">Proposta de Celina Leão para reforçar GDF Saúde recebe aval da CLDF</h3><p className="mt-3 text-slate-700">Crédito suplementar de R$ 125,6 milhões ao Inas foi aprovado na terça-feira (24) e aguarda sanção. Foto documental de arquivo da CLDF (2013): Josue Marinho, CC BY 3.0.</p><span className="mt-4 inline-block font-bold text-blue-800 underline">Ler reportagem completa na Voz de Brasília →</span></div>
            </a>
            <a href="/noticia/lula-ajuste-fiscal-orcamento-25-novembro-2026" className="group block overflow-hidden rounded-2xl bg-white shadow-xl border border-slate-200 transition-shadow hover:shadow-2xl">
              <img className="h-64 w-full object-contain bg-slate-100" src="https://upload.wikimedia.org/wikipedia/commons/f/f7/Imagens_de_Bras%C3%ADlia_-_Pal%C3%A1cio_do_Congresso_Nacional_%2854578742790%29.jpg" alt="Congresso Nacional em fotografia documental de arquivo" referrerPolicy="no-referrer" />
              <div className="p-5"><p className="text-xs font-black tracking-widest text-red-700">POLÍTICA · 25/11/2026</p><h3 className="mt-2 text-2xl font-black text-slate-950">Após sanção de Lula, governo libera R$ 3,43 bilhões do orçamento</h3><p className="mt-3 text-slate-700">Relatório divulgado na terça-feira (24) reduz a contenção de despesas, mas amplia a projeção de déficit primário.</p><p className="mt-2 text-xs text-slate-500">Foto documental de arquivo (09/06/2025): Leonardo Sá/Agência Senado · Wikimedia Commons (CC BY 2.0).</p><span className="mt-4 inline-block font-bold text-blue-800 underline">Ler reportagem completa na Voz de Brasília →</span></div>
            </a>
          </div>
        </section>
        </details>
<details className="mx-auto max-w-[1400px] px-4 py-4"><summary className="cursor-pointer text-lg font-bold text-slate-900">Edições anteriores — 23 e 22 de novembro</summary><section aria-label="Edição de segunda-feira, 23 de novembro de 2026" className="mx-auto max-w-[1400px] px-4 pt-5 pb-4">
          <div className="rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-slate-950 to-blue-950 px-6 py-7 text-white shadow-xl">
            <p className="text-sm font-black tracking-wider text-amber-300">TV VOZ DE BRASÍLIA · BRASÍLIA · SEGUNDA-FEIRA, 23/11/2026</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">Júlio César e Rôney Nemer: os compromissos dos eleitos com o Distrito Federal</h1>
            <p className="mt-3 text-base text-blue-100">Duas reportagens acompanham a agenda de 2027 na Câmara dos Deputados e na Câmara Legislativa do DF.</p>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <a href="/noticia/julio-cesar-reeleito-esporte-protecao-mulheres-2027" className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md hover:shadow-xl">
              <img src="https://www.camara.leg.br/internet/deputado/bandep/204372.jpg" alt="Fotografia oficial do deputado Júlio César Ribeiro" className="h-60 w-full object-contain bg-slate-100" />
              <div className="p-5"><span className="text-xs font-bold text-amber-700">POLÍTICA · 23/11/2026</span><h2 className="mt-2 text-xl font-extrabold leading-snug text-slate-900">Júlio César reforça esporte, juventude e proteção às mulheres como prioridades</h2><p className="mt-2 text-slate-700">Reeleito para o terceiro mandato, deputado federal projeta ações sociais e esportivas para 2027.</p><strong className="mt-3 block text-blue-800">LER REPORTAGEM COMPLETA →</strong></div>
            </a>
            <a href="/noticia/roney-nemer-retorno-cldf-mandato-participativo-2027" className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md hover:shadow-xl">
              <img src="https://images.metroimg.com/2022/04/12154107/roney-2.jpg" alt="Rôney Nemer, fotografia de arquivo" className="h-60 w-full object-contain bg-slate-100" />
              <div className="p-5"><span className="text-xs font-bold text-amber-700">DISTRITO FEDERAL · 23/11/2026</span><h2 className="mt-2 text-xl font-extrabold leading-snug text-slate-900">Rôney Nemer prepara retorno à CLDF e defende mandato participativo</h2><p className="mt-2 text-slate-700">Deputado eleito coloca saúde, transporte e desenvolvimento urbano entre suas prioridades.</p><strong className="mt-3 block text-blue-800">LER REPORTAGEM COMPLETA →</strong></div>
            </a>
          </div>
        </section>
        <section className="mx-auto max-w-[1400px] px-4 pt-5 pb-4" aria-label="Manchete: Shakira confirma quatro shows no Brasil">
          <a href="/shakira-brasil-2027" className="group grid overflow-hidden rounded-2xl border-2 border-amber-400 bg-slate-950 text-white shadow-xl transition-shadow hover:shadow-2xl md:grid-cols-[43%_57%]">
            <div className="relative min-h-[320px] overflow-hidden">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/SHARIKA_MEDELLIN_13_04_2025_%28122%29.jpg" alt="Shakira em apresentação real da turnê Las Mujeres Ya No Lloran em 2025" className="h-full w-full object-cover object-[center_35%] transition-transform duration-300 group-hover:scale-105" loading="eager" />
              <span className="absolute bottom-2 left-3 rounded bg-black/70 px-3 py-1 text-xs text-white">Foto real de arquivo: J.ébey / Wikimedia Commons (CC0)</span>
            </div>
            <div className="flex flex-col justify-center px-6 py-8 md:px-10">
              <span className="text-sm font-black uppercase tracking-widest text-amber-300">Destaque cultural · 22/11/2026 · Cultura e Turismo</span>
              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">Shakira volta ao Brasil: quatro shows entre o Réveillon e janeiro</h2>
              <p className="mt-4 text-base leading-relaxed text-blue-100 md:text-lg">Balneário Camboriú (31/12), Cariacica (03/01), Salvador (06/01) e Fortaleza (09/01). Ingressos começam a ser vendidos em 26 de novembro.</p>
              <span className="mt-6 inline-flex w-fit rounded-lg bg-amber-300 px-6 py-3 font-black text-slate-950">CONFIRA LOCAIS, DATAS E INGRESSOS →</span>
            </div>
          </a>
        </section>
        <Capa21Nov2026 />
        </details>
        <section className="mx-auto max-w-[1400px] px-4 py-8" aria-label="Reportagens completas do arquivo">
          <h2 className="mb-2 text-2xl font-bold text-slate-900">Reportagens e análises do acervo</h2>
          <p className="mb-6 text-slate-600">Conteúdo jornalístico publicado pela TV Voz de Brasília. Consulte a data original de cada reportagem.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentes.filter((p: any) => !atuais.includes(p) && String(p?.content?.rendered || p?.content || '').replace(/<[^>]*>/g, '').trim().length >= 500 && p?.slug && p?.featured_image).slice(0, 12).map((p: any) => (
              <article key={p.slug} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <a href={`/noticia/${encodeURIComponent(p.slug)}`} className="block">
                  <img src={p.featured_image} alt="" loading="lazy" className="h-44 w-full object-cover" />
                  <div className="p-5">
                    <p className="mb-2 text-xs font-semibold text-slate-500">{p.category || 'Jornalismo'} · {p.date ? formatoData.format(new Date(p.date)) : 'Arquivo'}</p>
                    <h3 className="text-lg font-bold text-slate-900">{String(p.title?.rendered || p.title || '').replace(/<[^>]*>/g, '')}</h3>
                    <p className="mt-3 text-sm text-slate-600">{String(p.excerpt?.rendered || p.excerpt || '').replace(/<[^>]*>/g, '').slice(0, 180)}</p>
                    <span className="mt-4 inline-block font-semibold text-green-700">Ler reportagem completa</span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>
        <div className="max-w-[1400px] mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-10">{categories.map((c) => (<CategoriesSection key={c.category} title={c.title} category={c.category} initialPosts={posts.filter((p: any) => p.categorySlug === c.category && p.featured_image && (p.content?.rendered || p.content)).slice(0, 4)} />))}</div>
            <aside className="lg:col-span-1"><div className="lg:sticky lg:top-24"><Sidebar /></div></aside>
          </div>
        </div>
        <div className="mb-2"><PremiumBanner variant={1} /></div>
        {maceioPosts.length > 0 && <MaceioShowcase />}

        <div className="mt-4 mb-2"><SponsorBanner sponsor="kumon" /></div>
        <div className="mt-2 mb-10"><PremiumBanner variant={2} /></div>
      </main>
      <Footer />
    </div>
  );
}
