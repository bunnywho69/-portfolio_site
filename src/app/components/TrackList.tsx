import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

type Track = readonly [title: string, time: string, description?: string];
export const hitlist: Track[] = [
  ["Unity Official Music Video (ft. Nasty Ninja)", "3:06"],
  ["RUN! Official Music Video (ft. Nasty Ninja)", "2:24"],
  ["Season 1 2019 Lobby Remix", "3:31"],
  ["Season 7 2022 Lobby Remix", "2:55"],
  ["Season 9 2020 Lobby Remix", "3:42"],
  ["AYO! Official Music Video (ft. Meryl Clews)", "3:03"],
  ["Bulletproof Official Music Video (ft. Suchita Shirke)", "2:58"],
  ["End of the Year Live Event", "45:11"],
];

type Player = { destroy(): void; loadPlaylist(options: { list: string; listType: "playlist"; index: number }): void };
type API = { Player: new (element: HTMLElement, options: {
  host: string;
  playerVars: { playsinline: number };
  events: { onReady(event: {target: Player}): void; onError(): void };
}) => Player };
type YouTubeWindow = Window & { YT?: API; onYouTubeIframeAPIReady?: () => void };
let apiPromise: Promise<API> | undefined;

function loadPlayerAPI() {
  const host = window as YouTubeWindow;
  if (host.YT?.Player) return Promise.resolve(host.YT);
  if (!apiPromise) apiPromise = new Promise<API>((resolve, reject) => {
    const script = document.createElement("script");
    const previous = host.onYouTubeIframeAPIReady;
    host.onYouTubeIframeAPIReady = () => {
      if (host.YT?.Player) resolve(host.YT);
      previous?.();
    };
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => { apiPromise = undefined; script.remove(); reject(new Error("Player unavailable")); };
    document.head.append(script);
  });
  return apiPromise;
}

function PlaylistFrame({ list, index, title }: { list: string; index: number; title: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    let player: Player | undefined;
    loadPlayerAPI().then(api => {
      if (!active || !frame.current) return;
      const target = document.createElement("div");
      frame.current.replaceChildren(target);
      player = new api.Player(target, {
        host: "https://www.youtube-nocookie.com", playerVars: { playsinline: 1 },
        events: {
          onReady: ({target}) => { if (active) target.loadPlaylist({ listType: "playlist", list, index }); },
          onError: () => { if (active) setFailed(true); },
        },
      });
      const iframe = frame.current.querySelector("iframe");
      if (iframe) iframe.title = title;
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; player?.destroy(); };
  }, [list, index, title]);
  return <><div className="playlist-frame" ref={frame} />{failed && <p role="status">YouTube could not play this video here. Try the playlist link below.</p>}</>;
}

export function TrackList({tracks, list, title}: {tracks: Track[]; list: string; title: string}) {
  return <ol className="track-list" aria-label={title}>{tracks.map(([name, time, description], index) =>
    <li key={name}><Dialog>
      <DialogTrigger asChild><button type="button" className="track-row" aria-label={`Play ${name}, ${time}`}>
        <Play size={16} aria-hidden="true" /><span><strong>{name}</strong>{description && <small>{description}</small>}</span><time>{time}</time>
      </button></DialogTrigger>
      <DialogContent className="media-dialog video-dialog" aria-describedby={undefined}>
        <DialogTitle>{name}</DialogTitle><PlaylistFrame title={name} list={list} index={index} />
        <a className="player-link" href={`https://www.youtube.com/playlist?list=${list}`} target="_blank" rel="noreferrer">Open playlist on YouTube ↗</a>
      </DialogContent>
    </Dialog></li>
  )}</ol>;
}
