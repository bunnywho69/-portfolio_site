import { useState, type ReactNode } from "react";
import { Play, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";
import "./portfolio-media.css";

type Video = { title: string; videoId?: string; playlistId?: string; cover?: string };
export const film: Video = { title: "Move On", videoId: "YLi9uxVK8XQ" };
export const cod: Video = { title: "Call of Duty Mobile", videoId: "3pyFW8d6UWk", playlistId: "PLWJXHbVDV2CmbAIriqtssf-kagXnO8e2G" };
export const placementFilms = [
  { title: "CREDITS", time: "0:10", videoId: "QMxRq4nUwlA", description: "I animated the closing credits in After Effects to give viewers time to read the names as the film ends." },
  { title: "FALAlumni FILM 1", time: "9:09", videoId: "nS-BR3galqc", description: "The full alumni film shows how my motion graphics fit into a finished piece for Falmouth University’s Employability Team." },
  { title: "TITLE CARD", time: "0:07", videoId: "Hq0_B7sXWTc", description: "A seven-second opening animation introduces the film’s title before the main footage begins." },
  { title: "LOWER THIRDS", time: "0:10", videoId: "P_2zU5L7VHU", description: "I designed animated name straps to identify speakers and their roles while keeping their faces in view." },
];
export const selections: Video[] = ["qwFCSXigkxk", "_yqP24v3XeE", "BLs2y8ecoho"].map((videoId, i) => ({ title: `Call of Duty selection ${i + 1}`, videoId }));

export function VideoPlayer({ item, label }: { item: Video; label?: string }) {
  const { title, videoId, playlistId } = item;
  const params = new URLSearchParams({ autoplay: "1", playsinline: "1" });
  if (playlistId) params.set("list", playlistId);
  const cover = item.cover || (videoId && `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
  const watch = new URLSearchParams();
  if (videoId) watch.set("v", videoId);
  if (playlistId) watch.set("list", playlistId);
  return <Dialog>
    <DialogTrigger asChild>
      <button type="button" className="video-tile" aria-label={`Play ${title}`}>
        {cover && <img src={cover} alt="" loading="lazy" />}
        <span className="video-play"><Play size={20} fill="currentColor" /></span>
        <span className="video-caption">{label || title}</span>
      </button>
    </DialogTrigger>
    <DialogContent className="media-dialog video-dialog" aria-describedby={undefined}>
      <DialogTitle>{title}</DialogTitle>
      <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${videoId || "videoseries"}?${params}`}
        referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      <a className="player-link" href={`https://www.youtube.com/${videoId ? "watch" : "playlist"}?${watch}`} target="_blank" rel="noreferrer">Open on YouTube ↗</a>
    </DialogContent>
  </Dialog>;
}

export function ImagePreview({ title, src, children }: { title: string; src: string; children: ReactNode }) {
  const [zoom, setZoom] = useState(false);
  return <Dialog onOpenChange={() => setZoom(false)}>
    <DialogTrigger asChild><button type="button" className="preview-trigger">{children}</button></DialogTrigger>
    <DialogContent className="media-dialog image-dialog" aria-describedby={undefined}>
      <DialogTitle>{title}</DialogTitle>
      <div className="image-scroll">
        <img className={zoom ? "zoomed" : ""} src={src} alt={title} />
      </div>
      <button type="button" className="player-link" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
        {zoom ? <ZoomOut size={16} /> : <ZoomIn size={16} />} {zoom ? "Fit image" : "Zoom in"}
      </button>
    </DialogContent>
  </Dialog>;
}

const images = import.meta.glob<string>("../../img/gallery/*.jpg", { eager: true, import: "default" });
const artwork = [
  ["july-prize", "July prize poster", "The tournament prize takes the headline, framed by character art."],
  ["showmatch-roadmap", "Showmatch roadmap", "A three-stage graphic takes teams from the opening round to the finals."],
  ["dual-caster", "Two-caster broadcast layout", "Paired camera windows keep both commentators in view."],
  ["july-winners", "5v5 winners", "A results poster gives the winning teams and their emblems the spotlight."],
  ["caster-announcement", "Meet the casters", "A square social announcement introduces the commentary team."],
  ["viva-la-codm", "Viva la CODM", "A red sports car anchors this widescreen video thumbnail."],
  ["solo-caster", "Solo caster frame", "A single presenter window sits inside the Global Series broadcast graphics."],
  ["match-highlight", "Match highlight layout", "A gameplay window and inset camera share the broadcast frame."],
  ["top-teams", "Top 16 teams", "Two columns organise the tournament field for an on-air reveal."],
  ["rankings", "Match rankings", "A scoreboard template for team standings between matches."],
  ["showdown", "1v1 Ultimate Showdown", "A wide event banner pairs opposing characters around the prize announcement."],
  ["showmatch-teams", "Showmatch lineup", "Team names and badges form the centre of the event poster."],
  ["multiplayer", "5v5 multiplayer tournament", "A social poster announces the format and prize pool."],
  ["caster-banner", "Caster announcement banner", "The caster announcement adapted to a wide format."],
];
export function Gallery() {
  return <section className="work-block"><h2>Posters &amp; broadcast graphics</h2>
    <p className="work-intro">The format followed the job. Square posters announce fixtures and winners in social feeds. Wide broadcast layouts leave room for gameplay, commentators and score tables.</p>
    <div className="art-grid">{artwork.map(([key, title, caption]) => {
      const src = images[`../../img/gallery/${key}.jpg`];
      return <figure key={key}><ImagePreview title={title} src={src}><img loading="lazy" src={src} alt={title} /></ImagePreview>
        <figcaption><strong>{title}</strong><p>{caption}</p></figcaption></figure>;
    })}</div>
  </section>;
}
