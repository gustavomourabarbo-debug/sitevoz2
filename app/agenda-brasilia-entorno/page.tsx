import Header from '@/components/layout/Header';
import Link from 'next/link';
export const metadata = {title:'Agenda Brasília e Entorno | Cultura, lazer e eventos',description:'Eventos confirmados, Réveillon, cultura e passeios em Brasília e Entorno.'};
const eventos = [
  ["30 DEZ–1 JAN","Cultura • Réveillon","Réveillon na Praça dos Orixás","Prainha, Lago Paranoá, Brasília","Gratuito • início em 30/12 às 16h","Samba, feira de artesanato, gastronomia e manifestações de tradição afro-brasileira. Confira programação e alterações junto à organização.","https://www.agenciabrasilia.df.gov.br/w/reveillon-na-praca-dos-orixas-tera-samba-e-rituais-as-margens-do-lago-paranoa"],
  [
    "28–30 DEZ",
    "Cultura",
    "Il Trovatore – ópera",
    "Escola de Música de Brasília, 602 Sul",
    "20h • gratuita",
    "Programação teatral divulgada para os três dias; confirme condições de acesso.",
    "https://agenda.bsb.br/events/2026-12-28/"
  ],
  [
    "29 DEZ–31 JAN",
    "Exposição",
    "Vik Muniz: A Olho Nu",
    "CCBB Brasília, SCES Trecho 2",
    "Terça a domingo, 9h–21h • gratuito",
    "Até 31 de janeiro; confira disponibilidade de sessões na página oficial.",
    "https://ccbb.com.br/brasilia/programacao/vik-muniz-a-olho-nu/"
  ],
  [
    "29 DEZ–31 JAN",
    "Família e arte",
    "Trilogia dos Sonhos",
    "CCBB Brasília, SCES Trecho 2",
    "Horários e ingresso: consultar organização",
    "Exposição em cartaz até 31/01. Verifique as sessões e a programação especial de feriados.",
    "https://ccbb.com.br/brasilia/programacao/trilogia-dos-sonhos/"
  ],
  [
    "30 DEZ–2 JAN",
    "Entorno • réveillon",
    "Réveillon Andorinhas",
    "Reserva Andorinhas, Pirenópolis (GO)",
    "Pago • consulte os lotes e horários",
    "Evento anunciado pela organização; verifique disponibilidade antes de viajar.",
    "https://baladapp.com.br/pt-BR/evento/reveillon-andorinhas/9562"
  ],
  [
    "31 DEZ–1 JAN",
    "Réveillon",
    "Réveillon Distrito Federal 2027",
    "Esplanada dos Ministérios, Brasília",
    "Gratuito • shows a partir das 15h nos dois dias",
    "Programação anunciada pela Secec-DF e atualizada em 29/12 às 22h04: Léo Santana, Gabriela Rocha, Ju Marques e músicos locais. Confira horários e condições de acesso na fonte oficial.",
    "https://agenciabrasilia.df.gov.br/w/reveillon-2027-tera-programacao-na-esplanada-dos-ministerios-e-celebracao-tradicional-na-prainha"
  ],
  [
    "31 DEZ–1 JAN",
    "Entorno • Réveillon",
    "Réveillon Complexo do Povo",
    "Complexo do Povo, Águas Lindas de Goiás (GO)",
    "22h de 31/12 às 4h de 1/1 • valores no organizador",
    "Música e festa da virada; confira preços e disponibilidade na página de ingressos.",
    "https://www.sympla.com.br/evento/reveillon-complexo-do-povo/3684590"
  ],
  [
    "1–31 JAN",
    "Família e lazer",
    "Zoológico de Brasília",
    "Avenida das Nações, L4 Sul",
    "8h30–17h • entrada gratuita em 1º/1",
    "Funcionará todos os dias de janeiro, conforme anúncio do GDF. Nos demais dias, consulte valores oficiais.",
    "https://agenciabrasilia.df.gov.br/w/zoologico-de-brasilia-abrira-todos-os-dias-durante-o-mes-de-janeiro"
  ],
  [
    "A PARTIR DE 29 DEZ",
    "Entorno • natureza",
    "Parque Estadual dos Pireneus",
    "Pirenópolis/Cocalzinho de Goiás",
    "8h–17h, acesso até 16h • gratuito",
    "Horário regular informado na página oficial; confirme funcionamento especial de fim de ano.",
    "https://goias.gov.br/parquesdegoias/parque-apa-e-unidade/parque-estadual-dos-pireneus-pep/"
  ],
  [
    "A PARTIR DE 29 DEZ",
    "Natureza",
    "Parque Nacional de Brasília",
    "Água Mineral, Brasília",
    "R$20 inteira / R$10 meia • confirme horário",
    "Trilhas e contato com a natureza. Piscinas interditadas para recuperação, conforme comunicado do ICMBio de 22/12.",
    "https://www.gov.br/icmbio/pt-br/assuntos/noticias/icmbio-inicia-obra-para-recuperacao-das-piscinas-do-parque-nacional-de-brasilia-df"
  ]
];
export default function AgendaBrasilia(){return <div className="min-h-screen bg-slate-50"><Header dataEdicao="2026-12-30"/><main className="mx-auto max-w-[1400px] px-4 py-8"><section className="rounded-2xl bg-slate-950 p-8 text-white shadow-lg"><p className="text-xs font-bold uppercase tracking-wider text-amber-300">TV VOZ DE BRASÍLIA • SERVIÇO</p><h1 className="mt-2 text-4xl font-black md:text-6xl">Agenda Brasília e Entorno</h1><p className="mt-4 max-w-3xl text-lg">Cultura, família, música, lazer e passeios em Brasília e nas cidades vizinhas. Confira as informações dos organizadores antes de sair de casa.</p><p className="mt-4 text-sm text-slate-300">Última atualização: 30/12/2026 • Horários de Brasília</p></section><div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{eventos.map(([date,category,title,place,price,desc,source])=><article key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><p className="font-extrabold text-emerald-800">{date}</p><p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{category}</p><h2 className="mt-2 text-2xl font-black text-slate-950">{title}</h2><p className="mt-3 font-semibold">📍 {place}</p><p className="mt-2 font-semibold text-emerald-900">{price}</p><p className="mt-3 text-justify text-gray-700">{desc}</p><a href={source} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-lg bg-emerald-800 px-4 py-2 font-bold text-white hover:bg-emerald-900">Fonte / programação e ingresso ↗</a></article>)}</div><div className="mt-8 rounded-xl bg-amber-50 p-5"><h2 className="text-2xl font-bold">Mais opções de agenda</h2><p className="mt-2">Eventos encerrados não aparecem neste guia. Para novas atividades, consulte também a agenda cultural.</p><a href="https://agenda.bsb.br/events/lista/?tribe-bar-date=2026-12-30" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-blue-800 underline">Agenda BSB — programação completa</a></div><Link href="/" className="mt-6 inline-block font-bold text-blue-800">← Voltar à capa</Link></main></div>}
