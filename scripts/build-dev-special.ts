/**
 * Builds lib/devSpecialData.ts (Dev's Universe) from Apple's iTunes Lookup API.
 *
 *   node scripts/build-dev-special.ts            # print the playlist only
 *   node scripts/build-dev-special.ts --write    # write lib/devSpecialData.ts
 *
 * One song per album: no cover may appear on two songs (checked below). To change the playlist,
 * edit GROUPS and re-run. The wall's artwork atlas holds 256 covers, so keep it at 256 or fewer.
 */
import fs from 'node:fs'

interface Track {
  wrapperType: string; kind?: string; trackId: number; trackName: string; artistName: string; collectionName?: string
  artworkUrl100?: string; previewUrl?: string; trackViewUrl?: string; primaryGenreName?: string; releaseDate?: string
}
interface Group { name: string; color: string; country: 'in' | 'us'; tracks: number[] }

const GROUPS: Group[] = [
  { name: "Sai Abhyankkar", color: '#ff4757', country: 'in', tracks: [
    6838218699, // FA FA FA — O.M: Operation Mole
    1836134453, // Oorum Blood — Oorum Blood
    1725350747, // Katchi Sera — Katchi Sera
    6810160531, // Magale — Magale
    1891570419, // Make Way For The King — Make Way For The King
    6789863106, // Vettri Thamizh Murugan — Vettri Thamizh Murugan
    1778022449, // Benz In The Universe Theme — Benz In The Universe Theme
    6842356380, // Price of the Throne — Price of the Throne
  ] },
  { name: "Anirudh Ravichander", color: '#ff9933', country: 'in', tracks: [
    6817733413, // Jailer 2 Theme — Jailer 2
    1712662876, // Naa Ready — Leo
    1479028336, // Hoyna Hoyna — Gang Leader
    1624359275, // Vikram (Title Track) — Vikram
    998319461, // Don'u Don'u Don'u (The Don's Romance) — Maari
    1048167151, // Aaluma Doluma — Vedalam
    1634831254, // Megham Karukatha — Megham Karukatha
    1618277598, // Beast Mode — Beast Mode
    1249405258, // Surviva — Vivegam
    6769824836, // Raga of Revenge — Raga of Revenge
    1060491369, // Enna Solla (The New Life of Tamizh) — Thangamagan
    1699735327, // Hukum - Thalaivar Alappara — Jailer
    1126377574, // Senjitaley — Remo
    1588864272, // Soul of Doctor (Theme) — Doctor
    1249655164, // Yaanji — Vikram Vedha
    973925739, // Dandanakka — Romeo Juliet
    587886498, // Ethir Neechal — Ethir Neechal
    679551428, // Oh Penne — Vanakkam Chennai
  ] },
  { name: "S.S. Thaman", color: '#33ccff', country: 'in', tracks: [
    1841845811, // Firestorm — They Call Him OG
    1609924889, // Kalaavathi — Kalaavathi
    685879669, // Edhirthu Nill — Biriyani
    472961723, // Kalasala Kalasala — Osthe
    1030681987, // U R My Darling — Vaalu
    1653239045, // Ranjithame — Ranjithame
    1502081157, // Maguva Maguva — Maguva Maguva
    720654445, // Yaarukkum Sollaama — All in All Azhagu Raja
    1857633947, // Gangadhara Shankara — Akhanda 2 - Thaandavam
    1594176032, // Akhanda - Title Song — Akhanda - Title Song
    1584077034, // Bheemla Nayak Title Song — Bheemla Nayak Title Song
    658121064, // Kajalu Chellivaa — Balupu
    991122021, // Ye Pilla Pilla — Pandaga Chesko
    1546999193, // Mangalyam — Eeswaran
    604346193, // Edhathan Kandutte — Settai
    1708912590, // Tum Tum — Tum Tum
  ] },
  { name: "Devi Sri Prasad", color: '#ffcc00', country: 'in', tracks: [
    1600014695, // Oo Antava Oo Oo Antava — Oo Antava Oo Oo Antava
    1076322074, // Nannaku Prematho — Nannaku Prematho
    977123034, // Super Machi — S/O Satyamurthy
    1022870188, // Yaendi Yaendi — Puli
    1020570574, // Charuseela — Srimanthudu
    1054879632, // Bang Bang Bangkok — Kumari 21 F
    1780997464, // Bujji Thalli — Bujji Thalli
    1241928345, // Gudilo Badilo Madilo — Gudilo Badilo Madilo
    923294766, // Ninnu Chudagaane — Attarrintiki Daaredi
    944012133, // Bommarillu (Music Bit) — Bommarillu
    791239427, // Nallavannu Solvaanga — Veeram
    371901080, // En Idhayam — Singam
    1296235558, // Trendu Maarina Friendu Maaradu (Friendship Anthem) — Vunnadhi Okate Zindagi
    928888830, // Udayinchina — Kalusukovalani
    1554430593, // Eswara — Uppena
  ] },
  { name: "Harris Jayaraj", color: '#ff66cc', country: 'in', tracks: [
    954197286, // Unakkenna Venum Sollu — Yennai Arindhaal
    937694075, // Danga Maari Oodhari — Anegan
    1138258881, // Halena — Iru Mugan
    414638693, // Ennamo Yeadho — Ko
    293940095, // Nenjukkul Peidhidum — Vaaranam Aayiram
    874289942, // Aathangara Orathil — Yaan
    727658432, // Vaan Engum Nee Minna — Endrendrum Punnagai
    796298041, // Anbe Anbe — Ithu Kathirvelan Kadhal
    951044695, // Oorellaam Unnai Kandu — Nannbenda
    686082078, // Kani Mozhiyae — Irandaam Ulagam
    467080215, // Mun Andhi — 7 Aum Arivu
    552126127, // Naani Koni — Maattrraan
    402013778, // Engeyum Kaadhal — Engeyum Kadhal
    1227391276, // Yemma Yea Alagamma — Vanamagan
    1535143808, // Oru Manam — Oru Manam
  ] },
  { name: "G.V. Prakash Kumar", color: '#9933ff', country: 'in', tracks: [
    367939401, // Inka Edho — Darling
    1779919433, // Sai Pallavi's Intro — Amaran
    603550268, // Yaaro Ivan — Yaaro Ivan
    662844167, // Vaanganna Vanakkanganna — Thalaivaa
    911459144, // A Love for Life — Raja Rani
    1273602655, // Mersal Arasan — Mersal
    479501312, // Pookkal Pookkum — Madharasapattinam
    1094178865, // Eena Meena Teeka — Theri
    402012166, // Yathe Yathe — Aadukalam
    1670118147, // Vaa Vaathi — Vaathi
    1205316725, // Life Is Beautiful — Deiva Thirumugal
    997735028, // Bittu Padam Di — Trisha Illana Nayanthara
    317557156, // Celebration of Life — Aayirathil Oruvan
    1527849396, // Pirai Thedum — Mayakkam Enna
    980173674, // Iravaaga Nee — Idu Enna Maayam
    1072680559, // Yedhedho Pennae — Meendum Oru Kadhal Kadhai
  ] },
  { name: "Yuvan Shankar Raja", color: '#33ff99', country: 'in', tracks: [
    642802879, // Aanandha Yaazhai — Thangameenkal
    454437298, // Mankatha Theme Music — Mankatha
    607197400, // Dheivangal Ellaam — Kedi Billa Killadi Ranga
    1597102120, // Dhanush Kodi's Theme — Maanaadu
    646630044, // Kadal Raasa Naan — Maryan
    530856994, // En Kadhal Solla — Paiya
    348887980, // Idhu Varai — Goa
    899050428, // Ek Do Teen — Anjaan
    700555953, // En Fuse Pochu — Arrambam
    521719353, // Billa 2 Theme Music — Billa 2
    555750708, // Saayndhu Saayndhu — Neethaane En Ponvasantham
    1598790723, // Mother Song — Mother Song
    1643836544, // Veera Soora — Veera Soora
    583505324, // Azhagho Azhaghu — Samar
    946431732, // Pachchai Vanna — Vai Raja Vai
  ] },
  { name: "Justin Bieber", color: '#74b9ff', country: 'us', tracks: [
    1440826328, // Love Yourself — Purpose
    1556175854, // Ghost — Justice
    1440650961, // Beauty and a Beat — Believe (Deluxe Edition)
    1574378625, // STAY — STAY
    1496639586, // Intentions — Changes
    1531508507, // Holy — Holy (feat. Chance the Rapper)
    1535542529, // Lonely — Lonely
    1544839502, // Anyone — Anyone
    1440661545, // Baby — My World 2.0 (Bonus Track Version)
    1492502431, // Yummy — Yummy
    1825994649, // DAISIES — SWAG
    1440867817, // Let Me Love You — Encore
  ] },
  { name: "Santhosh Narayanan", color: '#e84393', country: 'in', tracks: [
    1099809355, // Aval — Manithan
    1160785651, // Ei Suzhali — Kodi
    1121588786, // Ulagam Oruvanukka — Kabali
    1609245166, // Naan Naan — Mahaan
    916419713, // Endi Ippadi — Enakkul Oruvan
    1089095254, // Ka Ka Ka Po — Kadhalum Kadanthu Pogum
    1748573725, // Bujji Theme — Bujji Theme
    911703592, // Assault Sethu — Jigarthanda
  ] },
  { name: "Sushin Shyam", color: '#fdcb6e', country: 'in', tracks: [
    6831048833, // Aeroplane — Scene
    1672591507, // Aadharanjali — Romancham
    1601713144, // Thee Minnal — Minnal Murali
    1137076531, // Kisa Paathiyil — Kismath
    1623779603, // Michael In Action — Bheeshma Parvam
    1716896494, // Raheemun Aleemun — Malik
    1620885120, // Airprt Intro — Kurup
  ] },
  { name: "Kanye West", color: '#00cec9', country: 'us', tracks: [
    1440742918, // Runaway — My Beautiful Dark Twisted Fantasy
    1440669054, // Gold Digger — Late Registration
    1440895165, // Heartless — 808s & Heartbreak
    1440848099, // Ni**as in Paris — Watch the Throne
    1412873446, // Jesus Walks — The College Dropout
    1484937103, // Follow God — JESUS IS KING
    1888707290, // ALL THE LOVE — BULLY
    1442846712, // Flashing Lights — Graduation
  ] },
  { name: "Mickey J. Meyer", color: '#a29bfe', country: 'in', tracks: [
    6805994967, // Suringom — Suringom
    1392891578, // Gelupuleni Samaram — Gelupuleni Samaram
    1810689654, // Thanu — Thanu
    1598908200, // Sirivennela — Sirivennela
    1467883353, // Naalo Maimarapu — Naalo Maimarapu
    947288140, // Daredumdadum — Mukunda
    1479847455, // Waka Waka (Telugu) — Valmiki
  ] },
  { name: "Drake", color: '#ff4757', country: 'us', tracks: [
    1418213402, // In My Feelings — Scorpion
    1468618077, // Money In The Grave — The Best In The World Pack
    1584281770, // Way 2 Sexy — Certified Lover Boy
    1527584879, // Laugh Now Cry Later — Laugh Now Cry Later (feat. Lil Durk)
    1652999417, // Rich Flex — Her Loss
    1630231297, // Jimmy Cooks — Honestly, Nevermind
    1505943432, // Toosie Slide — Toosie Slide
  ] },
  { name: "Arctic Monkeys", color: '#ff9933', country: 'us', tracks: [
    663098065, // I Wanna Be Yours — AM
    121522167, // I Bet You Look Good on the Dancefloor — Whatever People Say I Am, That's What I'm Not
    251499489, // Fluorescent Adolescent — Favourite Worst Nightmare
    690852324, // Stop the World I Wanna Get Off With You — Why'd You Only Call Me When You're High?
    675833167, // Do I Wanna Know? — Do I Wanna Know?
    251054310, // Temptation Greets You Like Your Naughty Friend — Brianstorm
  ] },
  { name: "girl in red", color: '#33ccff', country: 'us', tracks: [
    1446460728, // i wanna be your girlfriend — chapter 1
    1441416638, // we fell in love in october — we fell in love in october / forget her
    1547248215, // Serotonin — if i could make it go quiet
    1476438387, // bad idea! — bad idea!
    1729230253, // Too Much — I'M DOING IT AGAIN BABY!
    1647266185, // October Passed Me By — October Passed Me By
  ] },
  { name: "Lana Del Rey", color: '#ffcc00', country: 'us', tracks: [
    1688315813, // Say Yes To Heaven — Say Yes To Heaven
    1474669071, // Doin' Time — Norman Fucking Rockwell!
    1440811817, // Video Games — Born to Die
    1475249155, // Season of the Witch — Season of the Witch
    1545567750, // Chemtrails Over the Country Club — Chemtrails Over the Country Club
    1435631225, // Mariners Apartment Complex — Mariners Apartment Complex
  ] },
  { name: "The Weeknd", color: '#ff66cc', country: 'us', tracks: [
    1499378607, // Blinding Lights — After Hours
    1363310482, // Call Out My Name — My Dear Melancholy,
    1440871420, // Starboy — Starboy
    1440826389, // Can't Feel My Face — Beauty Behind the Madness
    1579408008, // Take My Breath — Take My Breath
    1603171533, // Sacrifice — Dawn FM
  ] },
  { name: "Billie Eilish", color: '#9933ff', country: 'us', tracks: [
    1450695739, // bad guy — WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?
    1369380479, // lovely — lovely
    1487502476, // everything i wanted — everything i wanted
    1440899467, // ocean eyes — dont smile at me
    1739659142, // BIRDS OF A FEATHER — HIT ME HARD AND SOFT
  ] },
  { name: "Cigarettes After Sex", color: '#33ff99', country: 'us', tracks: [
    1266067536, // Nothing's Gonna Hurt You Baby — I.
    1217977755, // Apocalypse — Cigarettes After Sex
    1476598238, // Cry — Cry
    1446118012, // Neon Moon — Neon Moon
  ] },
  { name: "Suki Waterhouse", color: '#74b9ff', country: 'us', tracks: [
    1623489918, // Good Looking — Good Looking
    1747998192, // Supersad — Memoir of a Sparklemuffin
    1592223950, // Moves — I Can't Let Go
    1736964517, // My Fun — My Fun
  ] },
  { name: "Travis Scott", color: '#e84393', country: 'us', tracks: [
    1150135924, // goosebumps — Birds In The Trap Sing McKnight
    1421242781, // SICKO MODE — ASTROWORLD
    1481874619, // HIGHEST IN THE ROOM — HIGHEST IN THE ROOM
    940867798, // Mamacita — Mamacita (feat. Rich Homie Quan & Young Thug)
  ] },
  { name: "Tame Impala", color: '#fdcb6e', country: 'us', tracks: [
    1440838488, // The Less I Know the Better — Currents
    1497230972, // Borderline — The Slow Rush
    1874125269, // Dracula — Dracula (with JENNIE)
    1457154574, // Patience — Patience
  ] },
  { name: "Frank Ocean", color: '#00cec9', country: 'us', tracks: [
    1146195714, // Pink + White — Blonde
    1214557446, // Chanel — Chanel
    1349524898, // Moon River — Moon River
  ] },
  { name: "The Neighbourhood", color: '#a29bfe', country: 'us', tracks: [
    635016640, // Sweater Weather — I Love You.
    1030116024, // R.I.P. 2 My Youth — Wiped Out!
    646040936, // Wires — I'm Sorry...
  ] },
  { name: "Dev Special", color: '#d4af37', country: 'in', tracks: [
    6773013478, // God Mode Begins — Karuppu
    1808465858, // Sweety — Valentines Day Special Telugu Love Hits Vol-2
    1793551629, // Endhuko Emo Remix — Endhuko Emo Remix
    1345409434, // Agar Tum Saath Ho — Arijit Singh: Love Songs
    1071079655, // Jag Soona Soona Lage — Om Shanti Om
    923777625, // Diamond Girl — Baadshah
    1786071219, // Titli — Bollywood Beats By Vishal-Shekhar
    1598858434, // Rait Zara Si — Rait Zara Si
    1547931161, // Andham Vadi Choopera — Master (Telugu)
    299622543, // Naaloney Pongaynu — Surya S/o Krishnan
    1807326151, // Rooba Rooba Remix — Rooba Rooba Remix
    1329150083, // Pachchadanamey — Sakhi
    1766720719, // Ela Ela Naalo Lofi Mix — Ela Ela Naalo Lofi Mix
    1502254713, // Vaathi Coming — Vaathi Coming
    1752108560, // Sundari Neeve Lofi Mix — Sundari Neeve Lofi Mix
    985980566, // Jabilli Kosam (Male Version) — Indian Maestro: Ilaiyaraaja Sad Songs
    1676594464, // Jilibili Palukula (Lofi) — 80s Telugu Hits - Lofi
    1853340953, // The Return of Gambheera — They Call Him OG
    1696277849, // Baby Won't You Tell Me — Prabhas Romantic Telugu Superhits
    1546606177, // Psycho Saiyaan — Tollywood's Top 10 Party Hits Of 2020
    1569154610, // Ye Chota Nuvvunna — Telugu Romantic Hits
    1741522457, // Maate Vinadhuga Lofi Mix — Maate Vinadhuga Lofi Mix
    1492854573, // Buttabomma — Buttabomma
    1887274251, // Naanga Naalu Peru — Naanga Naalu Peru
    6768672676, // Verappa - Extended — Verappa - Extended
    1822614863, // Chikitu — Chikitu
    1841863719, // Naari Naari — Aagadu
    925483943, // Sir Osthara — Businessman
    1529560932, // Kung Fu Kumaari — Bruce Lee
    1792142279, // Bhoochadae — Race Gurram
    925138861, // Poovai Poovai — Dookudu
    1830123477, // Gala Gala — Nuvvu Naatho Emannavo Romantic Love Hits
    1842004268, // Bommali — Billa
    317721102, // Meow Meow — Mallanna
    1723602835, // Kurchi Madathapetti — Kurchi Madathapetti
    1107092891, // Athiloka Sundari — Sarrainodu
    1481685076, // Samajavaragamana — Samajavaragamana
    337856305, // My Love Is Gone — Aarya - 2
    1529565678, // Anaganaganaga — Aravindha Sametha
    466753916, // Mutyala Dhaarani — 7th Sense
    1691471292, // Priya Mithunam — Adipurush
    1690001431, // Ram Sita Ram — Ram Sita Ram
    928957398, // Valu Kalla Vayyari — Mass
    1744407536, // Rise Of Shouryangas — Salaar Pt. 1 - Ceasefire
    961365095, // Chali Chaliga — Shreya Ghoshal: All Time Telugu Hits
    925132570, // Dol Dol Dol Bhaje — Mr. Perfect
    924428791, // Yahoon Yahoon — Mirchi
    944011701, // Manassa — Munna
    924327022, // Orinayano — Rebel
    1478088595, // Bad Boy — Saaho
  ] },
  { name: "Dev Special", color: '#d4af37', country: 'us', tracks: [
    6763132040, // worry (Instrumental Slowed) — worry (Instrumental edition)
  ] },
]
/** Opens the universe: matches the Dev's Universe homepage video. */
const OPENER = /^fa fa fa/i

const OUT = 'lib/devSpecialData.ts'
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
async function lookup(ids: number[], country: string): Promise<Track[]> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${ids.join(',')}&entity=song&country=${country}&limit=200`, { signal: AbortSignal.timeout(20000) })
    if (res.ok) return ((await res.json()).results as Track[]).filter(t => t.wrapperType === 'track' && t.kind === 'song')
    await sleep(4000)
  }
  throw new Error(`lookup failed: ${ids}`)
}
const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) }

const lists: { group: Group; songs: Track[] }[] = []
const byId = new Map<number, Track>()
for (const country of ['in', 'us'] as const) {
  const ids = GROUPS.filter(g => g.country === country).flatMap(g => g.tracks)
  for (let i = 0; i < ids.length; i += 100) {
    for (const t of await lookup(ids.slice(i, i + 100), country)) byId.set(t.trackId, t)
    await sleep(1500)
  }
}
const covers = new Map<string, string>()
for (const group of GROUPS) {
  const songs = group.tracks.flatMap(id => {
    const t = byId.get(id)
    if (!t?.previewUrl || !t.artworkUrl100) { console.log(`  skipped (unavailable, or no preview/artwork): ${group.name} ${id}`); return [] }
    const cover = t.artworkUrl100.replace(/\/\d+x\d+bb.*/, '')
    if (covers.has(cover)) { console.log(`  skipped (same cover as "${covers.get(cover)}"): ${t.trackName}`); return [] }
    covers.set(cover, t.trackName)
    return [t]
  })
  if (songs.length) lists.push({ group, songs })
}

// Smart running order: every group is spread evenly over the whole playlist in proportion to its
// size, so "next track" keeps moving between films and artists and never repeats one twice.
const total = lists.reduce((n, l) => n + l.songs.length, 0)
const queues = lists.map(l => ({ ...l, songs: [...l.songs].sort((a, b) => Number(OPENER.test(b.trackName)) - Number(OPENER.test(a.trackName))), used: 0, size: l.songs.length }))
const order: { group: Group; track: Track }[] = []
while (order.length < total) {
  const last = order.at(-1)?.group
  const open = queues.filter(q => q.songs.length && (q.group.name !== last?.name || queues.every(o => o === q || !o.songs.length)))
  const pick = order.length === 0 ? open.find(q => OPENER.test(q.songs[0].trackName)) ?? open[0] : open.sort((a, b) => (a.used + 0.5) / a.size - (b.used + 0.5) / b.size)[0]
  order.push({ group: pick.group, track: pick.songs.shift()! })
  pick.used++
}

for (const { group, songs } of lists) console.log(`\n${group.name} (${songs.length}): ${songs.map(s => s.trackName).join(' · ')}`)
console.log(`\nTotal ${order.length}\nOrder: ${order.slice(0, 14).map(o => o.track.trackName).join(' → ')}`)

const nodes = order.map(({ group, track: t }) => {
  const h = hash(String(t.trackId)), r = (shift: number) => ((h >> shift) % 1000) / 1000
  return {
    id: String(t.trackId), name: t.trackName, artist: t.artistName, album: t.collectionName ?? 'Unknown Album',
    albumArt: t.artworkUrl100!.replace('100x100bb', '600x600bb'), previewUrl: t.previewUrl!, spotifyUrl: t.trackViewUrl ?? '',
    popularity: 60, // curated songs share the neutral score used in lib/musicProvider.ts
    genres: [t.primaryGenreName ?? 'Music', group.name], color: group.color, scale: 0.98,
    x: (r(0) - 0.5) * 80, y: (r(4) - 0.5) * 50, z: (r(8) - 0.5) * 30, vx: 0, vy: 0,
    releaseDate: t.releaseDate, source: 'curated',
  }
})
if (process.argv.includes('--write')) {
  fs.writeFileSync(OUT, `// Generated by scripts/build-dev-special.ts from Apple's iTunes Lookup API. Edit GROUPS there and re-run.
import { SongNode } from './types';

export const devSpecialData: SongNode[] = ${JSON.stringify(nodes, null, 2)};
`)
  console.log(`wrote ${OUT}`)
}
