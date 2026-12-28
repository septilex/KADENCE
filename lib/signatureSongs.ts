import { SongNode, Vibe } from './types';
import { devSpecialData } from './devSpecialData';

/** When the picks below were chosen, and how long they count as current. */
const PICKED_ON = Date.parse('2026-12-28')
const PICKS_VALID_MS = 60 * 24 * 60 * 60 * 1000

/**
 * The song that starts playing when a chart is opened. The hand-picked song below is used while it
 * is current; once it has left the live chart, or the picks are older than 60 days, the live
 * chart's own top song takes over (null = the caller plays it as soon as the chart has loaded).
 */
export function getFirstTrackForVibe(vibe: Vibe, live?: SongNode[] | null, now = Date.now()): SongNode | null {
  if (vibe === 'dev-special' && devSpecialData && devSpecialData.length > 0) {
    return devSpecialData[0];
  }
  const sig = SIGNATURE_SONGS[vibe];
  const current = !!sig && now - PICKED_ON < PICKS_VALID_MS
  if (live?.length) {
    const onChart = current ? live.find(s => s.id === sig.id && s.previewUrl) : undefined
    return onChart ?? live.find(s => s.previewUrl) ?? null
  }
  return current ? { ...sig, x: 0, y: 0, z: 0, vx: 0, vy: 0, scale: 1 } as SongNode : null
}

// Opening song per chart: current, charting songs chosen from Apple's live most-played and
// top-song charts on 2026-12-28. Previews are Apple's official 30-second clips.
export const SIGNATURE_SONGS: Record<Vibe, Omit<SongNode, 'x' | 'y' | 'z' | 'vx' | 'vy' | 'scale'>> = {
  'global-top-50': {
    id: "6822497774",
    name: "Housewife",
    artist: "Tate McRae",
    album: "Housewife - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/69/64/e4/6964e483-c02c-e389-14f4-c426e8c65f2c/196874840146.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/27/d4/0527d4f3-f6af-1ef8-6a32-25477b7b00ba/mzaf_18270786579537755861.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/housewife/6822497770?i=6822497774&uo=4",
    popularity: 96,
    color: "#1DB954",
    genres: ["pop","pop"],
    releaseDate: "2026-10-15T12:00:00Z"
  },
  'viral-50': {
    id: "6838484084",
    name: "The End Of The World (From “Avengers: Doomsday”)",
    artist: "SIENNA SPIRO",
    album: "The End Of The World (From “Avengers: Doomsday”) - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/03/d1/7203d10d-8688-fa29-2b5b-7eab7b028f47/26UM1IM47481.rgb.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cb/bf/58/cbbf5840-b758-398d-c29d-b1b3b7e62004/mzaf_10577828637010207610.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/gb/album/the-end-of-the-world-from-avengers-doomsday/6838484083?i=6838484084&uo=4",
    popularity: 73,
    color: "#1DB954",
    genres: ["pop","pop"],
    releaseDate: "2026-12-04T12:00:00Z"
  },
  'new-music-friday': {
    id: "6812477282",
    name: "Go Easy",
    artist: "Dua Lipa",
    album: "Grand Theft Auto VI: The Album",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5d/d3/1c/5dd31c9c-1e1c-0bbc-104f-4a42e2bb4c59/075679556424.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/e6/65/b2e6650d-f69b-4516-b001-971260f588a1/mzaf_5174736518170331568.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/go-easy/6812476961?i=6812477282&uo=2",
    popularity: 58,
    color: "#1DB954",
    genres: ["pop","indie"],
    releaseDate: "2026-11-20T04:00:00-07:00"
  },
  'hip-hop-central': {
    id: "6842594052",
    name: "VOGUE (feat. Tame Impala & FKA twigs)",
    artist: "Don Toliver",
    album: "NITROUS",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a3/87/aa/a387aaf2-367f-5445-1196-5ae316b7eba4/075679547279.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/eb/c0/58ebc056-29b3-6730-25f4-74fe6fe3cba2/mzaf_14048131015687696632.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052&uo=4",
    popularity: 97,
    color: "#1DB954",
    genres: ["hip-hop/rap","hip-hop"],
    releaseDate: "2026-12-03T12:00:00Z"
  },
  'pop-rising': {
    id: "6795697687",
    name: "Stop The Wedding!",
    artist: "Ashe",
    album: "Stop The Wedding! - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b7/55/7a/b7557aef-bb0a-cc57-25bf-979eee194f16/075679571403.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f2/5b/f7/f25bf72b-3eaa-4f4e-76bd-00d5fd9ea2b9/mzaf_15368875546218592546.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/stop-the-wedding/6795697684?i=6795697687&uo=4",
    popularity: 100,
    color: "#1DB954",
    genres: ["pop","pop"],
    releaseDate: "2026-08-07T12:00:00Z"
  },
  'dance-hits': {
    id: "6769070199",
    name: "Movin' To The Sun",
    artist: "HUGEL, Imael Angel & Ultra Naté",
    album: "Movin' To The Sun - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/96/61/7a/96617ab5-51da-7cfc-97e5-c5a6a893c210/1087654.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a9/d2/09/a9d209b4-55a5-67e8-2e15-949cb00e716d/mzaf_11935934741751979581.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/gb/album/movin-to-the-sun/6769069923?i=6769070199&uo=4",
    popularity: 100,
    color: "#1DB954",
    genres: ["electronic","dance"],
    releaseDate: "2026-05-22T12:00:00Z"
  },
  'mood-booster': {
    id: "6794168373",
    name: "Babydoll",
    artist: "Jamie Miller",
    album: "Babydoll - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e6/15/d2/e615d28f-70b5-e43a-b3c8-460dca39c9e5/26UMGIM97516.rgb.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4c/0f/a6/4c0fa6ea-c3d4-cfe3-8ceb-11dfffb2f53b/mzaf_131464960054833274.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/gb/album/babydoll/6794168372?i=6794168373&uo=4",
    popularity: 93,
    color: "#1DB954",
    genres: ["pop","pop"],
    releaseDate: "2026-08-07T12:00:00Z"
  },
  'late-night': {
    id: "6818209989",
    name: "Solar Eclipse",
    artist: "Drake & Don Toliver",
    album: "HABIBTI (FOMO)",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bb/45/62/bb4562a3-45a2-539c-b557-a18ea060a476/26UMGIM63616.rgb.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1e/b2/bc/1eb2bc0d-28e0-cc09-e24f-85b47358a773/mzaf_13880485937262246167.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/solar-eclipse/6818209777?i=6818209989&uo=4",
    popularity: 92,
    color: "#1DB954",
    genres: ["r&b/soul","r&b"],
    releaseDate: "2026-10-02T12:00:00Z"
  },
  'workout': {
    id: "6769568596",
    name: "Janice STFU",
    artist: "Drake",
    album: "ICEMAN",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/35/b9/06/35b90629-a873-14f8-4789-ffc324960038/26UMGIM63614.rgb.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/a3/18/a2a31893-76db-627e-0985-6c720be140b4/mzaf_4732841734320991384.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596&uo=4",
    popularity: 84,
    color: "#1DB954",
    genres: ["hip-hop/rap","workout"],
    releaseDate: "2026-05-15T12:00:00Z"
  },
  'chill-hits': {
    id: "6831576247",
    name: "Music All Over Her Body",
    artist: "Finn Askew",
    album: "Music All Over Her Body - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ce/59/e7/ce59e7d1-d300-a6ba-4b51-9c9c12f2bde9/5064089336592.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/f2/5d/8ff25d54-9c16-f025-dbc3-a6c4cf7e79ac/mzaf_6537853683271858199.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/gb/album/music-all-over-her-body/6831576064?i=6831576247&uo=4",
    popularity: 70,
    color: "#1DB954",
    genres: ["alternative","ambient"],
    releaseDate: "2026-09-16T12:00:00Z"
  },
  'dev-special': {
    id: "6773013478",
    name: "God Mode Begins",
    artist: "Sai Abhyankkar, Gana Muthu & Vishnu Edavan",
    album: "Karuppu (Original Motion Picture Soundtrack)",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d4/c4/38/d4c43885-7866-3ac4-e323-b9ca6a7621ec/cover.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/86/d0/3886d08d-1e96-dc45-d4fd-9138fc7748a3/mzaf_13976698916373719684.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/god-mode-begins/6773013206?i=6773013478&uo=4",
    popularity: 96,
    color: "#d4af37",
    genres: ["Tamil", "Dev Special"]
  },
  'top-telugu': {
    id: "6822181964",
    name: "One Sun One Moon",
    artist: "Anirudh Ravichander, Inno Genga, M.S Krsna, HEISENBERG & Bhaskara Bhatla",
    album: "Jailer 2 (Original Motion Picture Soundtrack)",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/73/50/d6/7350d69a-46c6-a863-20c8-6e0b89d22d59/885288865097.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8a/7c/ef/8a7cefdf-7480-fbda-2936-d3a9435433e7/mzaf_7684439208354059795.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/in/album/one-sun-one-moon/6822181956?i=6822181964&uo=2",
    popularity: 99,
    color: "#059669",
    genres: ["telugu","telugu"],
    releaseDate: "2026-09-25T05:00:00-07:00"
  },
  'top-tamil': {
    id: "6824423330",
    name: "Aeroplane (From \"Think Indie\")",
    artist: "Paal Dabba",
    album: "Aeroplane (From \"Think Indie\") - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8d/25/b0/8d25b043-c49f-d459-cda4-7d4a6bddff19/cover.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/75/b4/a575b413-0bbc-609a-ec4a-cfa725329eac/mzaf_11030545500268933846.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/in/album/aeroplane-from-think-indie/6824423320?i=6824423330&uo=4",
    popularity: 100,
    color: "#dc2626",
    genres: ["tamil","tamil"],
    releaseDate: "2026-10-24T12:00:00Z"
  },
  'top-hindi': {
    id: "6829145293",
    name: "Tu Mil Jaaye (From \"KING\")",
    artist: "Sachin-Jigar, Arijit Singh, Ed Sheeran, Madhubanti Bagchi & Kumaar",
    album: "Tu Mil Jaaye (From \"KING\") - Single",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/bf/37/ccbf3767-04e6-4a7f-ba93-f7377df30506/8903431225320_cover.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bf/12/a1/bf12a140-0047-6e21-c6aa-ac41717e98cb/mzaf_2837695838683751140.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/in/album/tu-mil-jaaye-from-king/6829145292?i=6829145293&uo=4",
    popularity: 100,
    color: "#f97316",
    genres: ["bollywood","hindi"],
    releaseDate: "2026-11-03T12:00:00Z"
  },
  'top-kpop': {
    id: "6841269754",
    name: "Love is Blind",
    artist: "CODE KUNST & Jung Kook",
    album: "Prankstar",
    albumArt: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/7d/f8/5b7df8d8-091e-748c-f992-5994f9650738/FrontCoverImage_1.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bf/20/34/bf203453-07b0-3599-c453-45800cc6b8db/mzaf_12826685518643516091.plus.aac.p.m4a",
    spotifyUrl: "https://music.apple.com/us/album/love-is-blind/6841269747?i=6841269754&uo=4",
    popularity: 100,
    color: "#8b5cf6",
    genres: ["k-pop","pop"],
    releaseDate: "2026-12-03T12:00:00Z"
  }
};
