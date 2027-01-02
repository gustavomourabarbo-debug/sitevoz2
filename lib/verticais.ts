import { edicao0201 } from '@/lib/edicao-0201-autoral';
import { edicao0101 } from '@/lib/edicao-0101-autoral';
import { edicao3112 } from '@/lib/edicao-3112-autoral';
import { edicao3012 } from '@/lib/edicao-3012-autoral';
import { edicao2912 } from '@/lib/edicao-2912-autoral';
import { edicao2812 } from '@/lib/edicao-2812-autoral';
import { edicao2712 } from '@/lib/edicao-2712-autoral';
import { edicao2612 } from '@/lib/edicao-2612-autoral';
import { edicao2512 } from '@/lib/edicao-2512-autoral';
export const verticais = [
  {
    "slug": "energia",
    "name": "Energia",
    "categories": [
      "energia"
    ],
    "icon": "⚡"
  },
  {
    "slug": "moveis-decoracao",
    "name": "Casa, Móveis e Decoração",
    "categories": [
      "imoveis",
      "moveis-decoracao"
    ],
    "icon": "⌂"
  },
  {
    "slug": "poder-justica-cidadania",
    "name": "Poder, Justiça e Cidadania",
    "categories": [
      "politica",
      "justica",
      "poder-justica-cidadania"
    ],
    "icon": "§"
  },
  {
    "slug": "mobilidade",
    "name": "Mobilidade, Aviação e Transporte",
    "categories": [
      "mobilidade"
    ],
    "icon": "↔"
  },
  {
    "slug": "tecnologia-ia-midia",
    "name": "Tecnologia, IA e Mídia",
    "categories": [
      "tecnologia",
      "tecnologia-ia-midia"
    ],
    "icon": "◈"
  },
  {
    "slug": "saude-beleza",
    "name": "Saúde e Bem-Estar",
    "categories": [
      "saude",
      "saude-beleza"
    ],
    "icon": "✚"
  },
  {
    "slug": "economia-negocios-consumo",
    "name": "Economia, Negócios e Consumo",
    "categories": [
      "economia",
      "economia-negocios-consumo"
    ],
    "icon": "▥"
  },
  {
    "slug": "gastronomia",
    "name": "Turismo, Hotelaria e Gastronomia",
    "categories": [
      "turismo",
      "gastronomia"
    ],
    "icon": "◉"
  },
  {
    "slug": "educacao-carreiras-cultura",
    "name": "Educação, Carreiras e Cultura",
    "categories": [
      "educacao",
      "cultura",
      "educacao-carreiras-cultura"
    ],
    "icon": "✦"
  },
  {
    "slug": "estilo-esporte-experiencias",
    "name": "Estilo, Esporte e Experiências",
    "categories": [
      "esporte",
      "esportes",
      "estilo-esporte-experiencias"
    ],
    "icon": "◆"
  }
];
const stories = [...edicao0201,...edicao0101,...edicao3112,...edicao3012,...edicao2912,...edicao2812,...edicao2712,...edicao2612,...edicao2512];
export function noticiasDeVertical(categories:string[]){return stories.filter(s=>categories.includes(s.categorySlug)).filter((s,i,a)=>a.findIndex(x=>x.slug===s.slug)===i).slice(0,4);}
