import { edicao0201 } from '@/lib/edicao-0201-autoral';
import { edicao0101 } from '@/lib/edicao-0101-autoral';
import { edicao3112 } from '@/lib/edicao-3112-autoral';
import { edicao3012 } from '@/lib/edicao-3012-autoral';
import { edicao2912 } from '@/lib/edicao-2912-autoral';
import { edicao2812 } from '@/lib/edicao-2812-autoral';
import { edicao2712 } from '@/lib/edicao-2712-autoral';
import { edicao2612 } from '@/lib/edicao-2612-autoral';
import { edicao2512 } from '@/lib/edicao-2512-autoral';
import { edicao2312 } from '@/lib/edicao-2312-autoral';
import { edicao2212 } from '@/lib/edicao-2212-autoral';
import { edicao2112 } from '@/lib/edicao-2112-autoral';
import { edicao2012 } from '@/lib/edicao-2012-autoral';
import { edicao1912 } from '@/lib/edicao-1912-autoral';
import { edicao1812 } from '@/lib/edicao-1812-autoral';
import { edicao1712 } from '@/lib/edicao-1712-autoral';
import { edicao1612 } from '@/lib/edicao-1612-autoral';
import { materias1512 as edicaoAnterior } from '@/lib/edicao-1512-autoral';
import { edicao1412 } from '@/lib/edicao-1412-autoral';
import { edicao1312, publicacao1312 } from '@/lib/edicao-1312-autoral';
import { edicao1212, publicacao1212 } from '@/lib/edicao-1212-autoral';
import { edicao0612 } from '@/lib/edicao-0612-autoral';
import { edicao0512, analiseMiriam } from '@/lib/edicao-0512-autoral';
import { edicao0412 } from '@/lib/edicao-0412-autoral';
import { edicao0312 } from '@/lib/edicao-0312-autoral';
import { edicao1112Local } from '@/lib/edicao-1112-local';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { Clock, Facebook, Twitter, Mail } from 'lucide-react';
import { getPostBySlug, getPosts } from '@/lib/wordpress';
import AdComponent from '@/components/common/AdComponent';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';

function textField(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'rendered' in value) {
    const rendered = (value as { rendered?: unknown }).rendered;
    if (typeof rendered === 'string') return rendered;
    if (rendered && typeof rendered === 'object' && 'rendered' in rendered) {
      const nested = (rendered as { rendered?: unknown }).rendered;
      return typeof nested === 'string' ? nested : '';
    }
  }
  return '';
}

const materias1512 = [...edicao0201,...edicao0101,...edicao3112, ...edicao3012, ...edicao2912, ...edicao2812, ...edicao2712, ...edicao2612, ...edicao2512, ...edicao2312, ...edicao2212, ...edicao2112, ...edicao2012, ...edicao1912, ...edicao1812, ...edicao1712, ...edicao1612, ...edicaoAnterior];

async function editorialPost(slug: string): Promise<any> {
  const story = materias1512.find(item => item.slug === slug);
  if (story) {
    return {
      slug, title: story.title, excerpt: story.lead, date: story.date,
      image_credit: story.credit, edicaoLocal1512: story,
      _embedded: {
        'wp:featuredmedia': [{ source_url: story.image }],
        author: [{ name: 'Redação TV Voz de Brasília' }],
        'wp:term': [[{ name: story.category, slug: story.categorySlug }]]
      }
    };
  }
  const atual = edicao1412.find(item => item.slug === slug);
  if (atual) {
    const foto = slug === 'lula-agenda-g20-miami-1412'
      ? '<p><small>Fotografia de P. Hughes, <a href="https://commons.wikimedia.org/wiki/File:Miami_-_Skyline_from_Harbor.jpg">Miami – Skyline from Harbor</a>, sob licença <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Enquadramento adaptado na capa.</small></p>'
      : '';
    return {
      slug, title: atual.title, excerpt: atual.lead, date: atual.date, image_credit: atual.credit,
      content: atual.paragraphs.map(p => '<p>' + p + '</p>').join('') +
        '<p><small>' + atual.fact + '.<br>Apuração com informações de ' + atual.source +
        '.<br>Atualização da TV Voz de Brasília em 14/12/2026.</small></p>' + foto,
      _embedded: {
        'wp:featuredmedia': [{ source_url: atual.image }],
        author: [{ name: 'Redação TV Voz de Brasília' }],
        'wp:term': [[{ name: atual.category, slug: atual.categorySlug }]]
      }
    };
  }
  const hoje = edicao1312.find(item => item.slug === slug);
  if (hoje) return {slug,title:hoje.title,excerpt:hoje.lead,date:publicacao1312,image_credit:hoje.credit,content:hoje.paragraphs.map(p=>'<p>'+p+'</p>').join('')+'<p><small>Apuração: '+hoje.source+'. Redação TV Voz de Brasília.</small></p>',_embedded:{'wp:featuredmedia':[{source_url:hoje.image}],author:[{name:'Redação TV Voz de Brasília'}],'wp:term':[[{name:hoje.category,slug:'distrito-federal'}]]}};
  const noticia = edicao1212.find(item => item.slug === slug);
  if (noticia) {
    const fontes = noticia.sources.map(([name, url]) =>
      '<a href="' + url + '" rel="noopener noreferrer">' + name + '</a>'
    ).join(' · ');
    return {
      slug, title: noticia.title, excerpt: noticia.lead, date: publicacao1212,
      image_credit: noticia.credit,
      content: noticia.paragraphs.map(p => '<p>' + p + '</p>').join('') +
        '<p><small>Com informações de ' + fontes + '.</small></p>',
      _embedded: {
        'wp:featuredmedia': [{source_url: noticia.image}],
        author: [{name: 'Redação TV Voz de Brasília'}],
        'wp:term': [[{name: noticia.category, slug: 'distrito-federal'}]]
      }
    };
  }
  const local = edicao1112Local.find(item => item.slug === slug);
  if (local) return {slug, title:local.title, excerpt:local.lead, date:local.date, content:'<p>'+local.lead+'</p><p><small>Apuração: '+local.source+'</small></p><section><h2>Comentário editorial</h2><p>'+local.comment+'</p><p><small>Texto editorial preparado para Paulo Fayad.</small></p></section>', _embedded:{'wp:featuredmedia':[{source_url:local.image}],author:[{name:'Redação TV Voz de Brasília'}],'wp:term':[[{name:local.category,slug:'noticias'}]]}};
  const s = [...edicao0612, ...edicao0512, ...edicao0412, ...edicao0312].find(item => item.slug === slug);
  if (!s) return getPostBySlug(slug);
  const analise = slug === analiseMiriam.slug
    ? '<section aria-labelledby="analise-paulo-fayad"><h2 id="analise-paulo-fayad">Análise | O que a Globo deve explicar ao público</h2><p><strong>Por Paulo Fayad</strong></p>'
      + analiseMiriam.paragraphs.map(p => '<p>' + p + '</p>').join('') + '</section>'
    : '';
  const licencaFoto = analise
    ? '<p><small><a href="https://commons.wikimedia.org/wiki/File:Miriam.leitao.jpg">Foto de arquivo</a> de Elza Fiúza/Agência Brasil, <a href="https://creativecommons.org/licenses/by/3.0/br/">CC BY 3.0 BR</a>. A foto é recortada na capa.</small></p>'
    : '';
  return { slug, title: s.title, excerpt: s.excerpt, date: (s.date || (slug.endsWith('-0612') ? '06/12/2026' : '05/12/2026')).split('/').reverse().join('-') + 'T12:00:00-03:00', image_credit: s.credit,
    content: s.paragraphs.map(p => '<p>' + p + '</p>').join('') + '<p><small>Fonte da informação: ' + s.source + '. Texto editorial da TV Voz de Brasília.</small></p>' + licencaFoto + analise,
    _embedded: { 'wp:featuredmedia': [{source_url:s.image}], author:[{name:'Redação TV Voz de Brasília'}], 'wp:term':[[{name:s.category,slug:'noticias'}]] }
  };
}
export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = new Set(materias1512.map(item => item.slug));
  try {
    const posts = await getPosts(200);
    for (const post of posts || []) {
      if (post?.slug) slugs.add(post.slug);
    }
  } catch (err) {
    console.error('Error generating static params for news detail:', err);
  }
  return Array.from(slugs, slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await editorialPost(params.slug);
  if (!post) return { title: 'Notícia não encontrada — TV Voz de Brasília' };
  const titulo = textField(post.title).replace(/<[^>]+>/g, '');
  const bruto = (textField(post.excerpt) || textField(post.content)).replace(/<[^>]+>/g, '').trim();
  const descricao = bruto.slice(0, 155);
  const imagem = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/og-image.jpg';
  const url = `https://www.vozdebrasilia.com.br/noticia/${params.slug}`;
  return {
    title: `${titulo} — TV Voz de Brasília`,
    description: descricao,
    alternates: { canonical: url },
    openGraph: {
      title: titulo,
      description: descricao,
      url,
      type: 'article',
      images: [{ url: imagem }],
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: titulo,
      description: descricao,
      images: [imagem],
    },
  };
}

export default async function NoticiaPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await editorialPost(params.slug);
  // The local editions do not appear in the WordPress feed.
  const latestLocal = [
    ...materias1512,
    ...edicao1412,
    ...edicao1312.map(item => ({ ...item, date: publicacao1312 })),
    ...edicao1212.filter(item=>!edicao1312.some(n=>n.slug===item.slug)).map(item => ({ ...item, date: publicacao1212 })),
    ...edicao1112Local
  ].map(item => ({
    id: item.slug, slug: item.slug, title: item.title, date: item.date,
    _embedded: { 'wp:featuredmedia': [{ source_url: item.image }] }
  }));
  const localSlugs = new Set(latestLocal.map(item => item.slug));
  const story: (typeof materias1512)[number] | undefined = post?.edicaoLocal1512;
  // A edição local já oferece mais de cinco matérias relacionadas.
  const recentPosts = story ? [] : (await getPosts(6)) || [];
  const related = [
    ...latestLocal,
    ...recentPosts.filter((item: any) => item.slug && !localSlugs.has(item.slug))
  ].sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="pt-24 pb-12 text-center">
          <h1 className="text-2xl font-bold text-gray-700">
            Notícia não encontrada.
          </h1>
          <Link href="/" className="text-green-600 mt-4 inline-block">
            ← Voltar para a home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

const titulo = textField(post.title).replace(/<[^>]+>/g, '');
  const conteudo = textField(post.content);
  const imagem =
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
  const fotoPrincipal = imagem && (
    <figure className="relative">
      <img src={imagem} alt={titulo} className="block w-full h-auto max-h-[520px] object-contain bg-slate-50" />
      {post.image_credit && <figcaption className="voz-photo-credit">{post.image_credit}</figcaption>}
    </figure>
  );
  const autor =
    post._embedded?.author?.[0]?.name || 'TV Voz de Brasília';
  const categoria =
    post._embedded?.['wp:term']?.[0]?.[0]?.name || 'Notícia';
  const categoriaSlug =
    post._embedded?.['wp:term']?.[0]?.[0]?.slug || '';
  const data = new Date(post.date).toLocaleDateString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const shareUrl = encodeURIComponent(
    'https://vozdebrasilia.com.br/noticia/' + post.slug
  );
  const shareText = encodeURIComponent(titulo);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: titulo,
    image: imagem ? [imagem] : undefined,
    datePublished: post.date,
    dateModified: post.modified || post.date,
    author: [{ '@type': 'Person', name: autor }],
    publisher: {
      '@type': 'Organization',
      name: 'TV Voz de Brasília',
      logo: { '@type': 'ImageObject', url: 'https://www.vozdebrasilia.com.br/logo.png' },
    },
    mainEntityOfPage: 'https://www.vozdebrasilia.com.br/noticia/' + post.slug,
    articleSection: categoria,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="pt-0 pb-12">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* CONTEÚDO PRINCIPAL */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
                {!story && fotoPrincipal}
                <div className="p-5 md:p-12">
                  {/* Publicidade complementar na página interna; não contabilizar como capa. */}
                  <GdfCampaignBanner placement="middle" />
                  <div className="mb-4">
                    <Link
                      href={'/categoria/' + categoriaSlug}
                      className="inline-block bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-green-700 transition-colors"
                    >
                      {categoria}
                    </Link>
                  </div>

                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                    {titulo}
                  </h1>

                  <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                        {autor.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {autor}
                        </div>
                        <div className="text-sm text-gray-500">Redator</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{data}</span>
                    </div>
                  </div>

                  {story && <div className="mb-6">{fotoPrincipal}</div>}

                  {/* COMPARTILHAMENTO */}
                  <div className="flex items-center gap-3 mb-8">
                    <span className="text-sm font-semibold text-gray-700">
                      Compartilhar:
                    </span>

                    <a
                      href={
                        'https://www.facebook.com/sharer/sharer.php?u=' +
                        shareUrl
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>

                    <a
                      href={
                        'https://twitter.com/intent/tweet?url=' +
                        shareUrl +
                        '&text=' +
                        shareText
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 bg-sky-500 hover:bg-sky-600 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>

                    <a
                      href={
                        'https://api.whatsapp.com/send?text=' +
                        shareText +
                        '%20' +
                        shareUrl
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>

                  {story ? (
                    <div className="prose prose-lg max-w-none text-justify text-gray-700">
                      {story.paragraphs.map((paragraph, index) => (
                        <p key={index} className="mb-4 text-lg leading-8">{paragraph}</p>
                      ))}
                      {story.slug === 'murilo-galdino-pesca-entrevista-3112' && (
                        <p className="mt-6"><a href="https://www.youtube.com/watch?v=e1Z1ZU_SZIA" target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-blue-800 px-4 py-2 font-semibold text-white no-underline hover:bg-blue-900">Assista à entrevista de arquivo com Paulo Fayad (25/02/2026)</a></p>
                      )}
                      {story.slug === 'paulo-fayad-wadih-damous-ans-1512' && (
                        <p className="mt-6">
                          <a href="https://www.youtube.com/watch?v=vMVMpBXqSe8" target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-blue-800 px-4 py-2 font-semibold text-white no-underline hover:bg-blue-900 focus-visible:outline focus-visible:outline-offset-4">
                            Assista à entrevista completa
                          </a>
                        </p>
                      )}
                      <p className="mt-6 text-sm text-slate-600">{story.source}</p>{(story.slug === "reforma-tributaria-proposta-prazo-1912" || story.slug === "setor-produtivo-reforma-domingo-2012") && <p className="text-sm text-slate-600">Fotografia de arquivo: <a href="https://commons.wikimedia.org/wiki/File:Nossa_Bras%C3%ADlia_-_Supremo_Tribunal_Federal_(30831757766).jpg">Toninho Tavares/Agência Brasília</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Sem alteração da imagem original.</p>}{'sourceUrl' in story && typeof story.sourceUrl === 'string' && <p className="mt-2 text-sm text-slate-600">Data do fato: {'fact' in story ? String(story.fact) : ''} · Atualização: {new Date(story.date).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}. <a className="font-bold text-blue-800 underline" href={story.sourceUrl} target="_blank" rel="noopener noreferrer">Consultar fonte oficial</a></p>}
                    </div>
                  ) : (
                    <div
                      className="prose prose-lg max-w-none"
                      dangerouslySetInnerHTML={{ __html: conteudo }}
                      style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#374151' }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 flex flex-col items-center">
                  <span className="text-[10px] text-gray-400 font-semibold mb-2 tracking-wider">PUBLICIDADE</span>
                  <AdComponent token="02cda84a0e4149c2855e170b9c26dedd" width="300" height="250" />
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="font-bold text-gray-900 mb-4 text-lg border-b pb-2">
                    Últimas Notícias
                  </h3>

                  <div className="space-y-4">
                    {related
                      .filter((r: any) => r.slug !== params.slug)
                      .slice(0, 5)
                      .map((r: any) => {
                        const rTitulo =
                          textField(r.title).replace(/<[^>]+>/g, '');
                        const rImagem =
                          r._embedded?.['wp:featuredmedia']?.[0]
                            ?.source_url || '';
                        const rData = new Date(r.date).toLocaleDateString(
                          'pt-BR',
                          { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' }
                        );

                        return (
                          <Link
                            key={r.id}
                            href={'/noticia/' + r.slug}
                            className="group flex gap-3"
                          >
                            {rImagem && (
                              <img
                                src={rImagem}
                                alt={rTitulo}
                                className="w-20 h-14 object-cover object-[50%_22%] rounded-lg flex-shrink-0"
                              />
                            )}

                            <div className="flex-1">
                              <h4 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors">
                                {rTitulo}
                              </h4>
                              <span className="text-xs text-gray-500">
                                {rData}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 🔥 BANNER RODAPÉ */}
        <div className="w-full text-center my-8 px-4">
          <AdComponent token="cad1456400464e69a8a7ada3d2ccab43" width="728" height="90" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
