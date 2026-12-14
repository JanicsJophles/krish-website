import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
const USERNAME = 'krishanator';
const PROFILE_URL = `https://www.last.fm/user/${USERNAME}`;

function safeUrl(value: unknown, host: string): string {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && (url.hostname === host || url.hostname.endsWith(`.${host}`)) ? url.href : '';
  } catch { return ''; }
}

export async function GET() {
  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'Listening history is unavailable.' }, { status: 503 });
  try {
    const url = new URL('https://ws.audioscrobbler.com/2.0/');
    url.search = new URLSearchParams({ method: 'user.getrecenttracks', user: USERNAME, api_key: apiKey, format: 'json', limit: '1' }).toString();
    const response = await fetch(url, { next: { revalidate: 30 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Last.fm unavailable');
    const data = await response.json();
    if (data.error || !data.recenttracks) throw new Error('Last.fm unavailable');
    const tracks = data.recenttracks.track;
    const track = Array.isArray(tracks) ? tracks[0] : tracks;
    if (!track || !track.name) return NextResponse.json({ isPlaying: false, track: null, profileUrl: PROFILE_URL });
    const images = Array.isArray(track.image) ? track.image : [];
    const image = images.find((item: { size?: string }) => item.size === 'large') || images[images.length - 1];
    return NextResponse.json({
      isPlaying: track['@attr']?.nowplaying === 'true',
      profileUrl: PROFILE_URL,
      track: {
        name: String(track.name),
        artist: String(track.artist?.['#text'] || ''),
        album: String(track.album?.['#text'] || ''),
        image: safeUrl(image?.['#text'], 'lastfm.freetls.fastly.net'),
        url: safeUrl(track.url, 'last.fm') || PROFILE_URL,
      },
    }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=30' } });
  } catch {
    // Never log upstream request URLs: they contain the API key.
    return NextResponse.json({ error: 'Listening history is temporarily unavailable.' }, { status: 502 });
  }
}
