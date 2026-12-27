import { BASE_VIDEOS, featuredVideos, thumbnail, player } from '@/lib/voz-videos';
export const dynamic = 'force-static';
const escapeXml = (s:string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c] || c));
export function GET() {
  const rows = featuredVideos.map(v => '<url><loc>'+escapeXml(BASE_VIDEOS+'/videos/'+v.slug)+'</loc><video:video><video:thumbnail_loc>'+escapeXml(thumbnail(v.id))+'</video:thumbnail_loc><video:title>'+escapeXml(v.title)+'</video:title><video:description>'+escapeXml(v.description)+'</video:description><video:player_loc>'+escapeXml(player(v.id))+'</video:player_loc><video:publication_date>'+escapeXml(v.uploadDate)+'</video:publication_date></video:video></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'+rows+'</urlset>',{ headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=1800'} });
}
