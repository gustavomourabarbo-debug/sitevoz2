const edition = [
  {
    slug: 'df-consulta-transporte-mobilidade-0212',
    category: 'Distrito Federal',
    categorySlug: 'distrito-federal',
    title: 'Mobilidade no DF: moradores podem sugerir mudanças no plano até sexta',
    time: '07:00',
    featured_image: '/images/editorial/mobilidade-df-0212.jpg',
    image_credit: 'Divulgação/Semob-DF',
    paragraphs: [
      'Moradores do Distrito Federal podem enviar sugestões pela internet até sexta-feira, 4 de dezembro, à minuta do Plano Diretor de Transporte e Mobilidade Sustentável. O texto está disponível no portal do PDTU, da Secretaria de Transporte e Mobilidade.',
      'A proposta reúne em uma única lei diretrizes para o transporte urbano e para a mobilidade sustentável. O texto trata de temas como transporte coletivo, segurança viária e circulação a pé e de bicicleta.',
      'As contribuições digitais ficam distribuídas por artigo. Segundo a Agência Brasília, moradores já fizeram observações a mais de 30 dispositivos da minuta.',
      'Entre os pontos com mais manifestações estão as definições de BRT, ruas completas e micromobilidade. Também aparecem propostas sobre o papel do transporte coletivo e sobre a destinação da receita do estacionamento rotativo.',
      'A audiência pública de sábado, 5 de dezembro, será das 9h às 12h no auditório do Museu Nacional da República. O credenciamento começa às 8h30.',
      'Na audiência, de caráter consultivo, serão apresentados o relatório final do plano e a minuta do projeto de lei. A previsão é de transmissão pela internet, com canais divulgados no portal do PDTU.',
      'Quem quiser contribuir pode identificar o artigo relacionado a um problema do seu trajeto e descrever a mudança desejada, mencionando o local e os horários em que a dificuldade aparece.',
    ],
    analysis: [
      'As contribuições sobre travessias, calçadas, pontos de ônibus e conexões entre linhas dão à equipe informações sobre o percurso completo de quem usa o sistema.',
      'Indicar exemplos de regiões administrativas diferentes ajuda a mostrar como uma mesma regra pode ter efeitos distintos no Plano Piloto e nas cidades mais distantes.',
      'A publicação de uma resposta a cada grupo de propostas permitirá acompanhar quais contribuições chegaram à próxima versão do texto.',
    ],
  },
  {
    slug: 'df-celina-revisao-gastos-servicos-0212',
    category: 'Distrito Federal',
    categorySlug: 'distrito-federal',
    title: 'Celina manda revisar gastos do DF e priorizar serviços essenciais',
    time: '06:59',
    featured_image: '/images/editorial/celina-orcamento-0212.jpg',
    image_credit: 'George Gianni/Agência Brasília',
    paragraphs: [
      'A governadora Celina Leão orientou as secretarias do Distrito Federal a revisar as despesas para manter os serviços públicos e os compromissos financeiros até o fim do ano.',
      'A medida foi apresentada em reunião com secretários de Estado e divulgada em 1º de dezembro pela Agência Brasília.',
      'Saúde, educação e transporte estão entre as prioridades anunciadas pelo governo distrital.',
      'Na saúde, a orientação abrange o pagamento de insumos da rede pública. A manutenção dos benefícios sociais também faz parte das prioridades.',
      'A governadora pediu continuidade aos serviços já contratados. Para as áreas que preparavam novos programas, a diretriz é evitar lançamentos neste momento.',
      'Cada pasta deverá rever suas despesas para identificar os gastos que podem ser cancelados ou adiados.',
      'O valor total a ser economizado e a relação de despesas afetadas são pontos a acompanhar conforme as decisões de cada secretaria forem divulgadas.',
    ],
    analysis: [
      'Para o morador, o efeito da revisão aparece na regularidade do ônibus, na disponibilidade de insumos nas unidades de saúde e no calendário de pagamento dos benefícios.',
      'Uma relação das despesas revistas por secretaria ajudaria a identificar o alcance da medida e os serviços que seguem financiados.',
      'A divulgação do valor economizado e do destino dos recursos permitirá avaliar a execução das prioridades anunciadas.',
    ],
  },
];

export const manualDaily0212 = edition.map(({ time, paragraphs, analysis, ...story }) => ({
  ...story,
  id: story.slug,
  date: `2026-12-02T${time}:00-03:00`,
  author: 'Redação TV Voz de Brasília',
  excerpt: paragraphs[0],
  content: [
    ...paragraphs.map(paragraph => `<p>${paragraph}</p>`),
    '<h2>Análise da redação</h2>',
    ...analysis.map(paragraph => `<p>${paragraph}</p>`),
    `<p><small>Apuração: Agência Brasília, 01/12/2026. Foto: ${story.image_credit}.</small></p>`,
  ].join(''),
}));
