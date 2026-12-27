import { showroomHtml } from './showroom-html';
export const dynamic = 'force-dynamic';
export function GET() {
  return new Response(showroomHtml, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow, noarchive' }
  });
}
