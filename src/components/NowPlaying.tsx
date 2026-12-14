'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';

interface ListeningData {
  isPlaying: boolean;
  profileUrl: string;
  track: { name: string; artist: string; album: string; image: string; url: string } | null;
}

export default function NowPlaying() {
  const [data, setData] = useState<ListeningData | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const retryFetch = useCallback(() => setRetry(value => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    const update = async () => {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const response = await fetch('/api/lastfm', { signal: controller.signal });
        if (!response.ok) throw new Error('Unavailable');
        const result: ListeningData = await response.json();
        if (!controller.signal.aborted) { setData(result); setFailed(false); }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        pending = false;
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    document.addEventListener('visibilitychange', update);
    return () => { controller.abort(); window.clearInterval(timer); document.removeEventListener('visibilitychange', update); };
  }, [retry]);

  const playing = Boolean(data?.isPlaying && !failed);
  return (
    <aside className="listening" aria-label="Listening on Last.fm" aria-busy={loading}>
      <div className="listening-intro"><span className={`ascii-equalizer ${playing ? 'is-playing' : ''}`} aria-hidden="true">{[0,1,2,3,4].map(bar=><i key={bar} style={{animationDelay:`${bar * -.19}s`}} />)}</span><span>{loading ? 'Tuning in…' : failed ? 'Last.fm is unavailable' : playing ? 'On repeat, right now.' : 'Last on the speakers.'}</span></div>
      {data?.track && !failed ? (
        <a href={data.track.url} target="_blank" rel="noopener noreferrer" className="listening-track">
          {data.track.image && <Image src={data.track.image} width={52} height={52} alt="" className="listening-cover" />}
          <span><strong>{data.track.name}</strong><span>{data.track.artist}{data.track.album ? ` / ${data.track.album}` : ''}</span></span><span className="listening-arrow" aria-hidden="true">↗</span>
        </a>
      ) : <p className="listening-empty">{loading ? 'Checking what’s on my speakers.' : failed ? 'The music can wait. The lab keeps going.' : 'No recent tracks to share yet.'}</p>}
      <div className="listening-source"><a href="https://www.last.fm/user/krishanator" target="_blank" rel="noopener noreferrer">krishanator on Last.fm ↗</a>{failed && <button onClick={retryFetch}>Retry</button>}</div>
    </aside>
  );
}
