import type { Metadata } from 'next';
import VideosFeed from './VideosFeed';

export const metadata: Metadata = {
  title: 'Vídeos e Reels | TV Voz de Brasília',
  description: 'Assista aos vídeos da TV Voz de Brasília: entrevistas, curiosidades, turismo, natureza e os Reels do Instagram oficial.',
  alternates: { canonical: 'https://www.vozdebrasilia.com.br/videos' },
  openGraph: {
    title: 'Vídeos e Reels | TV Voz de Brasília',
    description: 'Entrevistas exclusivas, natureza, turismo e curiosidades em vídeo.',
    url: 'https://www.vozdebrasilia.com.br/videos',
    type: 'website',
    siteName: 'TV Voz de Brasília',
  },
};

export default function Page() { return <VideosFeed />; }
