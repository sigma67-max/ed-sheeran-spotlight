import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ed Sheeran Spotlight | O universo de Ed Sheeran" },
      { name: "description", content: "Discografia, músicas, galeria, shows e história de Ed Sheeran." },
    ],
  }),
  component: Index,
});

const tabs = [
  ["Início", "🏠"],
  ["Discografia", "🎵"],
  ["Álbuns e músicas", "💿"],
  ["Galeria", "📸"],
  ["Shows e turnês", "🎤"],
  ["Sobre o Ed", "⭐"],
] as const;

const albums = [
  { name: "Want Some?", year: "2007", songs: ["You Break Me", "I'm Glad I'm Not You", "You Need To Cut Your Hair", "Sara", "Move On", "Yellow Pages", "Smile", "Postcards", "Two Blokes and a Double Bass", "The West Coast of Clare", "I Can't Spell"] },
  { name: "Loose Change", year: "2010", songs: ["Let It Out", "Homeless", "Little Bird", "Sofa", "One Night", "Firefly", "The City"] },
  { name: "Live at the Bedford", year: "2011", songs: ["The A Team", "Homeless", "The City", "Fall", "Wake Me Up", "You Need Me, I Don't Need You"] },
  { name: "+ (Plus)", year: "2011", songs: ["The A Team", "Drunk", "U.N.I", "Grade 8", "Wake Me Up", "Small Bump", "This", "The City", "Lego House", "You Need Me, I Don't Need You", "Kiss Me", "Give Me Love"] },
  { name: "× (Multiply)", year: "2014", songs: ["One", "I'm a Mess", "Sing", "Don't", "Nina", "Photograph", "Bloodstream", "Tenerife Sea", "Runaway", "The Man", "Thinking Out Loud", "Afire Love", "Take It Back", "Shirtsleeves", "Even My Dad Does Sometimes", "I See Fire", "All of the Stars", "English Rose", "Touch and Go", "New York", "Make It Rain"] },
  { name: "Jumpers for Goalposts: Live at Wembley Stadium", year: "2015", songs: ["I'm a Mess", "Lego House", "Photograph", "Bloodstream", "Thinking Out Loud", "The A Team", "Give Me Love", "Sing", "Don't", "Tenerife Sea", "I See Fire", "You Need Me, I Don't Need You"] },
  { name: "÷ (Divide)", year: "2017", songs: ["Eraser", "Castle on the Hill", "Dive", "Shape of You", "Perfect", "Galway Girl", "Happier", "New Man", "Hearts Don't Break Around Here", "What Do I Know?", "How Would You Feel (Paean)", "Supermarket Flowers", "Nancy Mulligan", "Barcelona", "Bibia Be Ye Ye", "Save Myself"] },
  { name: "No.6 Collaborations Project", year: "2019", songs: ["Beautiful People (feat. Khalid)", "South of the Border (feat. Camila Cabello & Cardi B)", "Cross Me (feat. Chance the Rapper & PnB Rock)", "Take Me Back to London (feat. Stormzy)", "Best Part of Me (feat. YEBBA)", "I Don't Care (with Justin Bieber)", "Antisocial (with Travis Scott)", "Remember the Name (feat. 50 Cent & Eminem)", "Feels (feat. J Hus & Young Thug)", "Put It All on Me (feat. Ella Mai)", "Nothing on You (feat. Dave & Paulo Londra)", "I Don't Want Your Money (feat. H.E.R.)", "1000 Nights (feat. A Boogie wit da Hoodie & Meek Mill)", "Way to Break My Heart (feat. Skrillex)", "BLOW (with Chris Stapleton & Bruno Mars)"] },
  { name: "= (Equals)", year: "2021", songs: ["Tides", "Shivers", "First Times", "Bad Habits", "Overpass Graffiti", "The Joker and the Queen", "Leave Your Life", "Collide", "2step", "Stop the Rain", "Love in Slow Motion", "Visiting Hours", "Sandman", "Be Right Now", "Afterglow", "One Life", "Penguins", "I Will Remember You", "Welcome to the World", "The Joker and the Queen (feat. Taylor Swift)", "2step (feat. Lil Baby)", "Bad Habits (feat. Bring Me the Horizon)", "Peru", "2step (feat. Chefin)"] },
  { name: "− (Subtract)", year: "2023", songs: ["Boat", "Salt Water", "Life Goes On", "Eyes Closed", "Dusty", "End of Youth", "Colourblind", "Curtains", "Borderline", "Spark", "Vega", "Sycamore", "No Strings", "The Hills of Aberfeldy", "Wildflowers", "Stoned", "Toughest", "Moving"] },
  { name: "Autumn Variations", year: "2023", songs: ["Magical", "England", "Amazing", "Plastic Bag", "Blue", "American Town", "That's on Me", "Page", "Midnight", "Spring", "Punchline", "When Will I Be Alright", "The Day I Was Born", "Head > Heels"] },
  { name: "+−=÷× (Tour Collection: Live)", year: "2024", songs: ["Tides", "BLOW", "Castle on the Hill", "Shivers", "The A Team", "Don't / Nina Medley", "Lego House", "Dive", "I See Fire", "Eyes Closed", "Give Me Love", "Collaborations Medley", "Lay It All on Me", "Overpass Graffiti", "Galway Girl", "Thinking Out Loud", "Sing", "Photograph", "Tenerife Sea", "Happier", "Perfect", "Bloodstream", "Afterglow", "You Need Me, I Don't Need You", "Shape of You", "Bad Habits"] },
  { name: "Play", year: "2025", songs: ["Opening", "Sapphire", "Azizam", "Old Phone", "Symmetry", "Camera", "In Other Words", "A Little More", "Slowly", "Don't Look Down", "The Vow", "For Always", "Heaven", "Problems", "War Game", "Regrets", "Freedom", "Skeletons", "Technicolour", "Satelite", "Lights Out", "Fade Out", "Crashing", "Rapture", "Sapphire (Punjabi Version) (feat. Arijit Singh)", "Spiral", "I Don't Wanna Go to Bed"] },
];
const eps = [
  ["The Orange Room (EP)", "2005", ["Moody Ballad of Ed", "Misery", "Typical Average", "Addicted", "I Love You"]],
  ["Ed Sheeran", "2006", ["Open Your Ears", "Beyond the Pale", "In Memory", "Insomniac’s Lullaby", "Quiet Ballad of Ed", "No Luck", "Stevensong", "Billy Ruskin", "Spark", "Pause", "The Sea", "Way Home"]],
  ["Want Some? (EP listing)", "2007", ["You Break Me", "I'm Glad I'm Not You", "You Need To Cut Your Hair", "Sara", "Move On", "Yellow Pages", "Smile", "Postcards", "Two Blokes and a Double Bass", "The West Coast of Clare", "I Can't Spell"]],
  ["You Need Me EP", "2009", ["You Need Me, I Don't Need You", "So", "Be Like You", "The City", "Sunburn"]],
  ["Live at the Bedford", "2010", ["The A Team", "Homeless", "The City", "Fall", "Wake Me Up", "You Need Me, I Don't Need You"]],
  ["Loose Change", "2010", ["Let It Out", "Homeless", "Little Bird", "Sofa", "One Night", "Firefly", "The City"]],
  ["Songs I Wrote With Amy", "2011", ["Fall", "Fire Alarms", "Where We Land", "Cold Coffee", "She"]],
  ["No.5 Collaborations Project", "2011", ["Lately (feat. Devlin)", "You (feat. Wiley)", "Family (feat. P Money)", "Radio (feat. JME)", "Little Lady (feat. Mikill Pane)", "Drown Me Out (feat. Ghetts)", "Nightmares (feat. Random Impulse, Sway & Wretch 32)", "Goodbye to You (feat. Dot Rotten)"]],
  ["The Slumdon Bridge", "2012", ["London Bridge (with Yelawolf)", "You Don't Know (feat. Yelawolf)", "Faces", "Outro"]],
  ["Don't EP", "2014", ["Don't (feat. Rick Ross)", "Be My Husband", "Everything You Are", "Friends"]],
  ["2step (The Remixes)", "2021", ["2step (feat. Lil Baby)", "2step (feat. Ultimo)", "2step (feat. Potter Payper)", "2step (feat. Antytila)", "2step (feat. Leto)", "2step (feat. Ellinoora)", "2step (feat. 1.Cuz)", "2step (feat. Budjerah)", "2step (Star.One Remix)", "2step (feat. Chefin)", "2step (feat. reezy)", "2step (feat. Quevedo)", "2step (feat. Denise Chaila)", "2step (feat. Armaan Malik)"]],
  ["kiss me under the light of a thousand stars!", "2024", ["Thinking Out Loud", "Perfect", "Dive", "Kiss Me", "Tenerife Sea", "Love in Slow Motion"]],
  ["my forgotten favourites", "2024", ["Grade 8", "One Night", "Cold Coffee", "Gold Rush", "Touch and Go", "Little Bird"]],
  ["names in lights at stadium heights", "2024", ["You Need Me, I Don't Need You", "Castle on the Hill", "Bad Habits", "Bloodstream", "Galway Girl", "Don't"]],
  ["songs I wrote that almost didn't make it", "2024", ["Shape of You", "2step", "You Need Me, I Don't Need You", "I'm a Mess", "Thinking Out Loud", "The Hills of Aberfeldy"]],
  ["Play (The Remixes)", "2025", ["Symmetry (feat. Karan Aujla) (Remix)", "Don't Look Down (feat. Hanumankind, Dhee & Santhosh Narayanan) (Remix)", "Sapphire (feat. Arijit Singh) (Remix)", "Heaven (feat. Jonita) (Remix)"]],
];
const singles = [
  ["The A Team", "2011"], ["You Need Me, I Don't Need You", "2011"], ["Lego House", "2011"], ["Drunk", "2012"], ["Small Bump", "2012"], ["Give Me Love", "2012"],
  ["I See Fire", "2013"], ["Sing", "2014"], ["Don't", "2014"], ["Thinking Out Loud", "2014"], ["Photograph", "2015"], ["Bloodstream", "2015"],
  ["Castle on the Hill", "2017"], ["Shape of You", "2017"], ["How Would You Feel (Paean)", "2017"], ["Perfect", "2017"], ["Happier", "2018"],
  ["I Don't Care", "2019"], ["Beautiful People", "2019"], ["Cross Me", "2019"], ["Best Part of Me", "2019"], ["BLOW", "2019"], ["Antisocial", "2019"],
  ["Afterglow", "2020"], ["Bad Habits", "2021"], ["Shivers", "2021"], ["Visiting Hours", "2021"], ["Overpass Graffiti", "2021"], ["Merry Christmas", "2021"],
  ["The Joker and the Queen", "2022"], ["2step", "2022"], ["Celestial", "2022"], ["Eyes Closed", "2023"], ["Boat", "2023"], ["A Beautiful Game", "2023"], ["F64", "2023"],
  ["Under the Tree", "2024"], ["Azizam", "2025"], ["Old Phone", "2025"], ["Sapphire", "2025"], ["A Little More", "2025"], ["Camera", "2025"], ["Drive", "2025"],
  ["Repeat It (feat. Martin Garrix)", "2026"], ["Tu Mil Jaaye (From KING)", "2026"],
  ["2step (Australian Remix)", "2022"], ["2step (Brazilian Remix)", "2022"], ["2step (Finnish Remix)", "2022"], ["2step (French Remix)", "2022"], ["2step (German Remix)", "2022"], ["2step (Indian Remix)", "2022"], ["2step (Irish Remix)", "2022"], ["2step (Italian Remix)", "2022"], ["2step (Spanish Remix)", "2022"], ["2step (Star.One Remix)", "2022"], ["2step (Swedish Remix)", "2022"], ["2step (UK Remix)", "2022"], ["2step (Ukrainian Remix)", "2022"],
  ["Bad Habits (Meduza Remix)", "2021"], ["Bad Habits (Fumez The Engineer Remix)", "2021"], ["Bad Habits (feat. Bring Me the Horizon)", "2022"],
  ["Perfect Duet (feat. Beyoncé)", "2017"], ["Perfect Symphony (feat. Andrea Bocelli)", "2017"], ["Photograph (Felix Jaehn Remix)", "2015"],
  ["Shape of You (Major Lazer Remix)", "2017"], ["Shape of You (Latin Remix)", "2017"], ["Shape of You (Stormzy Remix)", "2017"], ["South of the Border (Acoustic)", "2019"],
  ["Life Goes On (Remix) (feat. Luke Combs)", "2023"], ["Shivers (feat. Jessi & SUNMI)", "2021"], ["Shivers (remix)", "2021"],
  ["Azizam (Acoustic)", "2025"], ["Azizam (Persian Version) (feat. Googoosh)", "2025"], ["Don't Look Down (remix)", "2025"],
  ["All of the Stars", "2014"], ["Make It Rain", "2014"], ["Do They Know It's Christmas?", "2014"], ["Merry Christmas", "2021"], ["Under the Tree", "2024"],
];
const collaborations = [
  { title: "Everything Has Changed", people: "Taylor Swift", note: "Red (2012), álbum de Taylor Swift." },
  { title: "End Game", people: "Taylor Swift & Future", note: "reputation (2017), álbum de Taylor Swift." },
  { title: "River", people: "Eminem", note: "Revival (2017), álbum de Eminem." },
  { title: "Bam Bam", people: "Camila Cabello", note: "Familia (2022), álbum de Camila Cabello." },
  { title: "Growing Up (Sloane's Song)", people: "Macklemore & Ryan Lewis", note: "This Unruly Mess I've Made (2016), álbum de Macklemore & Ryan Lewis." },
  { title: "For My Hand", people: "Burna Boy", note: "Love, Damini (2022), álbum de Burna Boy." },
  { title: "Are You Entertained", people: "Russ", note: "Chomp 2 (2021), projeto de Russ." },
  { title: "Peru", people: "Fireboy DML", note: "Apollo (2020), faixa de Fireboy DML; versão com Ed lançada depois." },
  { title: "Hips Don't Lie (Spotify Anniversary Version)", people: "Shakira & Beéle", note: "Versão especial lançada por Shakira e Beéle." },
  { title: "Lay It All on Me", people: "Rudimental", note: "We the Generation (2015), álbum de Rudimental." },
  { title: "All About It", people: "Hoodie Allen", note: "People Keep Talking (2014), álbum de Hoodie Allen." },
  { title: "Be My Forever", people: "Christina Perri", note: "Head or Heart (2014), álbum de Christina Perri." },
  { title: "All My Life", people: "Major Lazer", note: "Participação registrada no catálogo de letras." },
  { title: "Nothing on You", people: "Paulo Londra & Dave", note: "Participação colaborativa lançada em No.6 Collaborations Project (2019), mantida também na categoria do álbum do Ed." },
  { title: "1000 Nights", people: "A Boogie wit da Hoodie & Meek Mill", note: "No.6 Collaborations Project (2019), álbum do Ed; também listado aqui por ser colaboração." },
  { title: "Remember the Name", people: "50 Cent & Eminem", note: "No.6 Collaborations Project (2019), álbum do Ed; também listado aqui por ser colaboração." },
];

const trackLinks: Record<string, { youtube?: string; spotify?: string }> = {
  "The A Team": {
    youtube: "https://youtu.be/UAWcs5H-qgQ",
    spotify: "https://open.spotify.com/track/1VdZ0vKfR5jneCmWIUAMxK",
  },
  "Shape of You": {
    youtube: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
    spotify: "https://open.spotify.com/track/0g60mr7Cw9ncf7fyyfmbLp",
  },
  "Perfect": {
    youtube: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
    spotify: "https://open.spotify.com/track/5jqwenmNZwHLLHTy8RQt7K",
  },
  "Photograph": {
    spotify: "https://open.spotify.com/track/1HNkqx9Ahdgi1Ixy2xkKkL",
  },
  "Thinking Out Loud": {
    spotify: "https://open.spotify.com/track/34gCuhDGsG4bRPIf9bb02f",
  },
  "Lego House": {
    youtube: "https://www.youtube.com/watch?v=c4BLVznuWnU",
  },
  "Give Me Love": {
    youtube: "https://www.youtube.com/watch?v=FOjdXSrtUxA",
  },
  "You Need Me, I Don't Need You": {
    youtube: "https://www.youtube.com/watch?v=ZXvzzTICvJs",
  },
  "Small Bump": {
    youtube: "https://www.youtube.com/watch?v=A_af256mnTE",
  },
  "Sing": {
    youtube: "https://www.youtube.com/watch?v=tlYcUqEPN58",
  },
  "Don't": {
    youtube: "https://www.youtube.com/watch?v=iD2rhdFRehU",
  },
  "One": {
    youtube: "https://www.youtube.com/watch?v=Ix9NXVIbm2A",
  },
  "I See Fire": {
    youtube: "https://www.youtube.com/watch?v=mllXxyHTzfg",
  },
  "Bloodstream": {
    youtube: "https://www.youtube.com/watch?v=Orq_75kFi8I",
  },
  "Castle on the Hill": {
    youtube: "https://www.youtube.com/watch?v=K0ibBPhiaG0",
  },
  "Galway Girl": {
    youtube: "https://www.youtube.com/watch?v=87gWaABqGYs",
  },
  "Happier": {
    youtube: "https://www.youtube.com/watch?v=iWZmdoY1aTE",
  },
  "How Would You Feel (Paean)": {
    youtube: "https://www.youtube.com/watch?v=wY473jAptyw",
  },
  "Boat": {
    youtube: "https://www.youtube.com/watch?v=mKEphyIbtXo",
  },
  "Salt Water": {
    youtube: "https://www.youtube.com/watch?v=kBHmd_oPStQ",
  },
  "Eyes Closed": {
    youtube: "https://www.youtube.com/watch?v=u6wOyMUs74I",
  },
  "Life Goes On": {
    youtube: "https://www.youtube.com/watch?v=JiqDOoghs50",
  },
  "End of Youth": {
    youtube: "https://www.youtube.com/watch?v=Kn1ooIeua28",
  },
  "Colourblind": {
    youtube: "https://www.youtube.com/watch?v=PwkTnaQv7Jo",
  },
  "Curtains": {
    youtube: "https://www.youtube.com/watch?v=YxSj3TP90SA",
  },
  "Borderline": {
    youtube: "https://www.youtube.com/watch?v=dqrJDcLqckw",
  },
  "Spark": {
    youtube: "https://www.youtube.com/watch?v=4IHh8d5RhOM",
  },
  "Vega": {
    youtube: "https://www.youtube.com/watch?v=xgBd84lK1gE",
  },
  "Sycamore": {
    youtube: "https://www.youtube.com/watch?v=geFq3n7-6dk",
  },
  "No Strings": {
    youtube: "https://www.youtube.com/watch?v=juwh4K2Dvrk",
  },
  "The Hills of Aberfeldy": {
    youtube: "https://www.youtube.com/watch?v=29lq-cvvlSo",
  },
  "I Don't Care (with Justin Bieber)": {
    youtube: "https://www.youtube.com/watch?v=y83x7MgzWOA",
  },
  "Beautiful People (feat. Khalid)": {
    youtube: "https://www.youtube.com/watch?v=S5n9emOr7SQ",
  },
  "Cross Me (feat. Chance the Rapper & PnB Rock)": {
    youtube: "https://www.youtube.com/watch?v=NP4kwI_phnA",
  },
  "BLOW (with Chris Stapleton & Bruno Mars)": {
    youtube: "https://www.youtube.com/watch?v=s93NCuXt7x4",
  },
  "Photograph": {
    youtube: "https://www.youtube.com/watch?v=nSDgHBxUbVQ",
    spotify: "https://open.spotify.com/track/1HNkqx9Ahdgi1Ixy2xkKkL",
  },
  "Thinking Out Loud": {
    youtube: "https://www.youtube.com/watch?v=lp-EO5I60KA",
    spotify: "https://open.spotify.com/track/34gCuhDGsG4bRPIf9bb02f",
  },
  "I Don't Care": {
    youtube: "https://www.youtube.com/watch?v=y83x7MgzWOA",
  },
  "Beautiful People": {
    youtube: "https://www.youtube.com/watch?v=S5n9emOr7SQ",
  },
  "BLOW": {
    youtube: "https://www.youtube.com/watch?v=s93NCuXt7x4",
  },
  "Sapphire": {
    youtube: "https://www.youtube.com/watch?v=JgDNFQ2RaLQ",
  },
  "Old Phone": {
    youtube: "https://www.youtube.com/watch?v=rj5dxoMY-dE",
  },
};

const timeline = [
  ["1991", "Nasce em Halifax, Inglaterra."],
  ["Infância", "Cresce em Framlingham, Suffolk, e começa a tocar música."],
  ["2008", "Vai para Londres para perseguir a carreira musical."],
  ["2011", "Lança + (Plus), seu álbum de estreia."],
  ["2014", "Lança × (Multiply), com sucessos como Thinking Out Loud."],
  ["2017", "÷ (Divide) chega ao mundo com Shape of You e Perfect."],
  ["2023", "Lança Subtract e Autumn Variations."],
  ["2025", "Abre uma nova fase musical com Play."],
];

function Index() {
  const [active, setActive] = useState("Início");
  const [selectedAlbum, setSelectedAlbum] = useState(albums[0].name);
  const [musicSection, setMusicSection] = useState("Álbuns");
  const [selectedSingle, setSelectedSingle] = useState(singles[0][0]);
  const [selectedEp, setSelectedEp] = useState(eps[0][0]);
  const [selectedCollaboration, setSelectedCollaboration] = useState(collaborations[0].title);
  const [selectedTrack, setSelectedTrack] = useState<{ title: string; source: string; year: string } | null>(null);

  const album = albums.find((item) => item.name === selectedAlbum) ?? albums[0];
  const single = singles.find(([title]) => title === selectedSingle) ?? singles[0];
  const ep = eps.find(([title]) => title === selectedEp) ?? eps[0];
  const collaboration = collaborations.find((item) => item.title === selectedCollaboration) ?? collaborations[0];
  const selectedTrackLinks = selectedTrack ? trackLinks[selectedTrack.title] : undefined;

  return (
    <main className="min-h-screen bg-background pb-28 text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <button onClick={() => setActive("Início")} className="font-display text-2xl font-semibold">
          Ed Sheeran <span className="text-primary">Spotlight</span>
        </button>
        <span className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">Fan site · feito com carinho</span>
      </header>

      <div className="mx-auto max-w-6xl px-6">
        {active === "Início" && (
          <section className="grid min-h-[65vh] items-center gap-10 py-12 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-primary">Cantor · compositor · contador de histórias</p>
              <h1 className="font-display text-6xl leading-[0.95] sm:text-8xl">A música<br />tem um <span className="text-primary italic">lugar.</span></h1>
              <p className="mt-8 max-w-xl text-lg text-muted-foreground">Entre melodias acústicas, letras sinceras e shows gigantes, explore o universo de Ed Sheeran.</p>
              <button onClick={() => setActive("Discografia")} className="mt-8 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition hover:opacity-90">Explorar discografia ↗</button>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-primary/15" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Ed_Sheeran-6956_%28cropped%29.jpg" alt="Ed Sheeran" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl" />
              <p className="mt-3 text-center text-xs text-muted-foreground">Ed Sheeran</p>
            </div>
          </section>
        )}

        {active === "Discografia" && (
          <section className="py-12">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">A jornada em álbuns</p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl">Discografia</h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">Dos primeiros acordes aos grandes palcos: conheça os principais projetos de Ed.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{albums.map((item, i) => <button key={item.name} onClick={() => { setSelectedAlbum(item.name); setActive("Álbuns e músicas"); }} className="rounded-2xl border border-border bg-card p-6 text-left transition hover:-translate-y-1 hover:border-primary"><span className="font-display text-5xl text-primary">{String(i + 1).padStart(2, "0")}</span><h2 className="mt-5 text-xl font-semibold">{item.name}</h2><p className="mt-1 text-sm text-muted-foreground">{item.year} · Ver músicas ↗</p></button>)}</div>
          </section>
        )}

        {active === "Álbuns e músicas" && (
          <section className="py-12">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Dê o play</p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl">Álbuns e músicas</h1>
            {selectedTrack ? (
              <article className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10">
                <button onClick={() => setSelectedTrack(null)} className="mb-8 rounded-full border border-border px-4 py-2 text-sm transition hover:border-primary">← Voltar às músicas</button>
                <p className="text-sm uppercase tracking-[0.25em] text-primary">Informações da música</p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">{selectedTrack.title}</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-background p-4"><p className="text-xs uppercase tracking-widest text-muted-foreground">Lançamento / coleção</p><p className="mt-2 font-medium">{selectedTrack.source}</p></div>
                  <div className="rounded-2xl bg-background p-4"><p className="text-xs uppercase tracking-widest text-muted-foreground">Ano</p><p className="mt-2 font-medium">{selectedTrack.year}</p></div>
                </div>
                <p className="mt-6 leading-relaxed text-muted-foreground">Esta música faz parte do catálogo musical de Ed Sheeran. Aqui você pode consultar a qual lançamento ela pertence e conhecer um pouco mais sobre sua trajetória.</p>
                {(selectedTrackLinks?.youtube || selectedTrackLinks?.spotify) && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {selectedTrackLinks.youtube && <a href={selectedTrackLinks.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">▶ Ouvir no YouTube</a>}
                    {selectedTrackLinks.spotify && <a href={selectedTrackLinks.spotify} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3 font-medium transition hover:border-primary">♫ Ouvir no Spotify</a>}
                  </div>
                )}
              </article>
            ) : <>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Categorias de músicas">
              {["Álbuns", "Singles", "EPs", "Colaborações"].map((item) => <button key={item} role="tab" aria-selected={musicSection === item} onClick={() => setMusicSection(item)} className={`rounded-full px-5 py-3 text-sm font-medium transition ${musicSection === item ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:border-primary"}`}>{item}</button>)}
            </div>
            {musicSection === "Álbuns" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="album-choice">Escolha um álbum</label>
              <select id="album-choice" value={selectedAlbum} onChange={(event) => setSelectedAlbum(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{albums.map((item) => <option key={item.name} value={item.name}>{item.name} ({item.year})</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">{album.year}</p><h2 className="mt-2 font-display text-4xl">{album.name}</h2><ol className="mt-8">{album.songs.map((song, i) => <li key={song} className="border-b border-border py-2"><button onClick={() => setSelectedTrack({ title: song, source: album.name, year: album.year })} className="flex w-full items-center gap-4 py-2 text-left transition hover:text-primary"><span className="w-7 text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><span className="text-lg">{song}</span><span className="ml-auto text-sm text-muted-foreground">Ver detalhes ↗</span></button></li>)}</ol></div>
              <p className="mt-4 text-xs text-muted-foreground">Confira as faixas de cada álbum do Ed Sheeran! 🎵</p>
            </>}
            {musicSection === "Singles" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="single-choice">Escolha um single</label>
              <select id="single-choice" value={selectedSingle} onChange={(event) => setSelectedSingle(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{singles.map(([title, year], i) => <option key={title + year + i} value={title}>{title} ({year})</option>)}</select>
              <button onClick={() => setSelectedTrack({ title: single[0], source: "Single", year: single[1] })} className="mt-8 block w-full rounded-3xl border border-border bg-card p-6 text-left transition hover:border-primary sm:p-10"><p className="text-sm text-primary">{single[1]}</p><h2 className="mt-2 font-display text-4xl">{single[0]}</h2><p className="mt-4 text-muted-foreground">Single / versão de lançamento de Ed Sheeran ({single[1]}). Clique para ver informações ↗</p></button>
            </>}
            {musicSection === "EPs" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="ep-choice">Escolha um EP</label>
              <select id="ep-choice" value={selectedEp} onChange={(event) => setSelectedEp(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{eps.map(([title, year]) => <option key={title} value={title}>{title} ({year})</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">{ep[1]}</p><h2 className="mt-2 font-display text-4xl">{ep[0]}</h2><ol className="mt-8">{(ep[2] ?? []).map((song, i) => <li key={song} className="border-b border-border py-2"><button onClick={() => setSelectedTrack({ title: song, source: ep[0], year: ep[1] })} className="flex w-full items-center gap-4 py-2 text-left transition hover:text-primary"><span className="w-7 text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><span className="text-lg">{song}</span><span className="ml-auto text-sm text-muted-foreground">Ver detalhes ↗</span></button></li>)}</ol>{(!ep[2] || ep[2].length === 0) && <p className="mt-4 text-sm text-muted-foreground">O catálogo consultado não apresenta a lista completa de faixas deste lançamento.</p>}</div>
            </>}
            {musicSection === "Colaborações" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="collaboration-choice">Escolha uma colaboração</label>
              <select id="collaboration-choice" value={selectedCollaboration} onChange={(event) => setSelectedCollaboration(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{collaborations.map((item) => <option key={item.title} value={item.title}>Com {item.people}</option>)}</select>
              <button onClick={() => setSelectedTrack({ title: collaboration.title, source: "Colaboração com " + collaboration.people, year: "Consulte o lançamento" })} className="mt-8 block w-full rounded-3xl border border-border bg-card p-6 text-left transition hover:border-primary sm:p-10"><p className="text-sm text-primary">Com {collaboration.people}</p><h2 className="mt-2 font-display text-4xl">{collaboration.title}</h2><p className="mt-4 text-muted-foreground">{collaboration.note}</p><p className="mt-4 text-sm text-primary">Clique para ver informações ↗</p></button>
            </>}
            </>}
          </section>
        )}

        {active === "Galeria" && (
          <section className="py-12">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Momentos em imagens</p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl">Galeria</h1>
            <div className="mt-10 grid gap-5 sm:grid-cols-2"><figure className="overflow-hidden rounded-3xl bg-card"><img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Ed_Sheeran-6956_%28cropped%29.jpg" alt="Retrato de Ed Sheeran" className="aspect-[4/5] w-full object-cover" /><figcaption className="p-4 text-sm text-muted-foreground">Retrato de Ed Sheeran</figcaption></figure><figure className="overflow-hidden rounded-3xl bg-card"><img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/Ed_Sheeran_performing_live.jpg" alt="Ed Sheeran em apresentação ao vivo" className="aspect-[4/5] w-full object-cover" /><figcaption className="p-4 text-sm text-muted-foreground">Ed no palco</figcaption></figure></div>
          </section>
        )}

        {active === "Shows e turnês" && (
          <section className="py-12">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Ao vivo é diferente</p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl">Shows e turnês</h1>
            <div className="mt-10 space-y-4">{[["2011–2013", "＋ Tour", "A fase de estreia, levando as canções a novos públicos."], ["2014–2015", "× Tour", "A turnê mundial da era Multiply."], ["2017–2019", "÷ Tour", "Uma turnê gigantesca, com Ed criando camadas ao vivo com seu pedal de loop."], ["2022–2025", "+–=÷× Tour (Mathematics Tour)", "Uma celebração dos álbuns matemáticos e de diferentes fases da carreira."]].map(([years, name, detail]) => <article key={name} className="rounded-2xl border border-border p-6"><p className="text-sm text-primary">{years}</p><h2 className="mt-2 font-display text-3xl">{name}</h2><p className="mt-2 text-muted-foreground">{detail}</p></article>)}</div>
          </section>
        )}

        {active === "Sobre o Ed" && (
          <section className="py-12">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Por trás das canções</p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl">Sobre o Ed</h1>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground"><p>Edward Christopher Sheeran é um cantor e compositor britânico, conhecido por misturar pop, folk, hip-hop e música acústica em canções marcadas por histórias pessoais.</p><p>Com voz, violão e um pedal de loop, Ed construiu um formato de show muito próprio: grava camadas de instrumentos e voz ao vivo para criar arranjos completos no palco.</p><p>Seu trabalho passeia por temas como amor, amizade, saudade, família e crescimento. É essa mistura de simplicidade e emoção que aproxima tantas pessoas de suas músicas.</p></div>
            <h2 className="mt-14 font-display text-3xl">Uma linha do tempo</h2>
            <ol className="mt-6 space-y-5">{timeline.map(([year, detail]) => <li key={year} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-border pb-5"><span className="font-display text-xl text-primary">{year}</span><span>{detail}</span></li>)}</ol>
          </section>
        )}
      </div>

      <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 px-2 py-3 shadow-lg backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-start gap-1 overflow-x-auto sm:justify-center">{tabs.map(([label, emoji]) => <button key={label} onClick={() => { setActive(label); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-current={active === label ? "page" : undefined} className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs transition sm:min-w-24 sm:flex-row sm:justify-center sm:text-sm ${active === label ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}><span className="text-lg">{emoji}</span><span>{label}</span></button>)}</div>
      </nav>
    </main>
  );
}
