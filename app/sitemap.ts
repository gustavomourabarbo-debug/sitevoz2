import { edicao0201 } from '@/lib/edicao-0201-autoral';
import { edicao0101 } from '@/lib/edicao-0101-autoral';
import { edicao3112 } from '@/lib/edicao-3112-autoral';
import { edicao3012 } from '@/lib/edicao-3012-autoral';
import { featuredVideos } from '@/lib/voz-videos';
import { edicao2012 } from '@/lib/edicao-2012-autoral';
import { edicao1912 } from '@/lib/edicao-1912-autoral';
import { edicao1812 } from '@/lib/edicao-1812-autoral';
import { edicao1712 } from '@/lib/edicao-1712-autoral';
import { edicao1612 } from '@/lib/edicao-1612-autoral';
import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/wordpress';

export const revalidate = 1800; // mapa do site regenerado a cada 30 min

const BASE = 'https://www.vozdebrasilia.com.br';

const CATEGORIAS = [
  'politica',
  'distrito-federal',
  'turismo',
  'saude',
  'tecnologia',
  'esportes',
  'economia',
  'cultura',
  'gastronomia',
  'entrevistas',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: any[] = [];
  try {
    posts = (await getPosts(500)) || [];
  } catch {
    posts = [];
  }

  const now = new Date();

  const estaticas: MetadataRoute.Sitemap = [
    ...[...edicao0201,...edicao0101,...edicao3112,...edicao3012,...edicao2012, ...edicao1912, ...edicao1812, ...edicao1712, ...edicao1612].map(story => ({ url: BASE + '/noticia/' + story.slug, lastModified: new Date(story.date) })),
    { url: BASE + '/noticia/natal-palacio-da-alvorada', lastModified: new Date('2026-12-01') },
    { url: BASE + '/noticia/velorio-eunicio-oliveira-congresso', lastModified: new Date('2026-12-01') },
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'hourly', priority: 1 },
    { url: `${BASE}/xelvya`, lastModified: new Date('2026-11-20'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/agendas-oficiais`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/verticais`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/internacional`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/nina-turma-da-natureza`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/videos`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE}/entrevistas`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/instituto-brazil-just`, lastModified: new Date('2026-11-25'), changeFrequency: 'monthly', priority: 0.8 },
  ];

  const categorias: MetadataRoute.Sitemap = CATEGORIAS.map((slug) => ({
    url: `${BASE}/categoria/${slug}`,
    lastModified: now,
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }));

  const noticias: MetadataRoute.Sitemap = posts
    .filter((p: any) => p?.slug)
    .map((p: any) => ({
      url: `${BASE}/noticia/${p.slug}`,
      lastModified: p?.date ? new Date(p.date) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));

  const especiais: MetadataRoute.Sitemap = ["funai-balanco-cnpi-30-novembro-2026","funai-reservas-noroeste-brasilia-30-novembro-2026","vladimir-lima-habitacao-30-novembro-2026","wellington-dias-seguranca-alimentar-30-novembro-2026","direitos-humanos-protecao-liderancas-30-novembro-2026"].map(slug=>({url:BASE+'/noticia/'+slug,lastModified:new Date('2026-11-30'),changeFrequency:'weekly' as const,priority:0.9}));
 const boletim3011: MetadataRoute.Sitemap = ["df-feriado-servicos-3011","df-mulher-cursos-3011","df-adasa-chuvas-3011","df-santa-luzia-infraestrutura-3011","df-planaltina-esporte-3011","df-viva-flor-protecao-3011","df-mobilizacao-mulheres-3011","br-igualdade-racial-planalto-3011","br-caged-outubro-3011","br-decimo-terceiro-3011","br-alcantara-tecnologia-3011","br-lula-educacao-3011"].map(slug=>({url:BASE+'/noticia/'+slug,lastModified:new Date('2026-11-30'),changeFrequency:'weekly' as const,priority:0.9}));
 return [...estaticas, ...featuredVideos.map(v => ({ url: BASE + '/videos/' + v.slug, lastModified: new Date(v.uploadDate) })), ...categorias, ...noticias, ...especiais, ...boletim3011];
}
