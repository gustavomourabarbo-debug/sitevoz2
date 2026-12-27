// Publicações próprias verificadas no canal oficial TV Voz de Brasília.
export const BASE_VIDEOS = 'https://www.vozdebrasilia.com.br';
export const featuredVideos = [
  { slug:'anuario-brasileiro-25-anos', id:'UMAFu_pdo5s', title:'Anuário Brasileiro: 25 anos — a edição histórica', description:'Conheça a edição histórica de 25 anos do Anuário Brasileiro, a última edição impressa.', uploadDate:'2026-12-22T09:52:25-08:00', duration:'PT16S', vertical:true },
  { slug:'entrevista-presidente-ans', id:'vMVMpBXqSe8', title:'EXCLUSIVO | Presidente da ANS: reajustes, cobertura negada e proposta com o IBGE', description:'Paulo Fayad entrevista Wadih Damous, presidente da ANS, sobre saúde suplementar, cobertura, reajustes e proposta com o IBGE.', uploadDate:'2026-12-15T18:35:58-08:00', duration:'PT36M47S', vertical:false },
  { slug:'nina-gotinha-magica', id:'0HqJVMGE_oM', title:'Uma gotinha salva a flor da Nina! | Educação ambiental infantil', description:'Nina descobre como economizar água e cuidar da natureza nesta aventura educativa da Turma da Natureza.', uploadDate:'2026-12-22T15:07:11-08:00', duration:'PT31S', vertical:true },
] as const;
export const thumbnail = (id: string) => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
export const player = (id: string) => 'https://www.youtube-nocookie.com/embed/' + id;
