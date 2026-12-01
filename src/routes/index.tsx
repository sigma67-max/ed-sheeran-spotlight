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
  { name: "+ (Plus)", year: "2011", songs: ["The A Team", "Lego House", "Give Me Love", "Drunk"] },
  { name: "× (Multiply)", year: "2014", songs: ["Sing", "Don't", "Thinking Out Loud", "Photograph"] },
  { name: "Jumpers for Goalposts: Live at Wembley Stadium", year: "2015", songs: [] },
  { name: "÷ (Divide)", year: "2017", songs: ["Castle on the Hill", "Shape of You", "Perfect", "Galway Girl"] },
  { name: "No.6 Collaborations Project", year: "2019", songs: ["Beautiful People", "I Don't Care", "South of the Border", "Take Me Back to London"] },
  { name: "= (Equals)", year: "2021", songs: ["Bad Habits", "Shivers", "Overpass Graffiti", "Visiting Hours"] },
  { name: "− (Subtract)", year: "2023", songs: ["Eyes Closed", "Boat", "Life Goes On", "Curtains"] },
  { name: "Apple Music Live: Ed Sheeran", year: "2023", songs: [] },
  { name: "Autumn Variations", year: "2023", songs: ["American Town", "Plastic Bag", "Blue", "When Will I Be Alright"] },
  { name: "+−=÷× (Tour Collection)", year: "2024", songs: [] },
  { name: "+−=÷× (Tour Collection: Live)", year: "2024", songs: [] },
  { name: "Ed Sheeran (Amazon Music Songline)", year: "2025", songs: [] },
  { name: "Play", year: "2025", songs: ["Azizam", "Old Phone", "Sapphire", "Camera"] },
];
const eps = [
  ["The Orange Room EP", "2005"], ["Ed Sheeran", "2006"], ["Want Some?", "2007"],
  ["You Need Me", "2009"], ["Live at the Bedford", "2010"], ["Loose Change", "2010"],
  ["Songs I Wrote With Amy", "2010"], ["iTunes Festival: London 2011", "2011"],
  ["No.5 Collaborations Project", "2011"], ["One Take", "2011"], ["Spotify Session", "2011"],
  ["Thank You EP", "2011"], ["iTunes Festival: London 2012", "2012"], ["The Slumdon Bridge", "2012"],
  ["Daytrotter Studio", "2013"], ["Deezer Session", "2014"], ["Deezer Sessions", "2021"],
  ["kiss me under the light of a thousand stars!", "2024"], ["my forgotten favourites", "2024"],
  ["names in lights at stadium heights", "2024"], ["songs I wrote that almost didn’t make it", "2024"],
  ["Play (The Remixes)", "2025"],
];
const singles = [
  ["Let It Out", "2010"], ["Lego House", "2011"], ["Little Lady", "2011"], ["Small Bump", "2011"],
  ["The A Team", "2011"], ["You Need Me, I Don't Need You", "2011"], ["Drunk", "2012"],
  ["Give Me Love", "2012"], ["I See Fire", "2013"], ["Don't", "2014"], ["Friends", "2014"],
  ["Make It Rain", "2014"], ["One", "2014"], ["Sing", "2014"], ["Thinking Out Loud", "2014"],
  ["Bloodstream", "2015"], ["Photograph", "2015"], ["Castle on the Hill", "2017"],
  ["Galway Girl", "2017"], ["How Would You Feel (Paean)", "2017"], ["Perfect", "2017"],
  ["Perfect Duet", "2017"], ["Perfect Symphony", "2017"], ["Shape of You", "2017"],
  ["Happier", "2018"], ["New Man", "2018"], ["Antisocial", "2019"], ["Beautiful People", "2019"],
  ["Best Part of Me", "2019"], ["BLOW", "2019"], ["Cross Me", "2019"], ["I Don't Care", "2019"],
  ["One Life", "2019"], ["Put It All on Me", "2019"], ["Remember the Name", "2019"],
  ["South of the Border", "2019"], ["Afterglow", "2020"], ["Bad Habits", "2021"],
  ["Merry Christmas", "2021"], ["Overpass Graffiti", "2021"], ["Shivers", "2021"],
  ["Visiting Hours", "2021"], ["2step", "2022"], ["Celestial", "2022"],
  ["The Joker and the Queen", "2022"], ["A Beautiful Game", "2023"], ["Boat", "2023"],
  ["Eyes Closed", "2023"], ["F64", "2023"], ["Life Goes On", "2023"], ["Under the Tree", "2024"],
  ["A Little More", "2025"], ["Azizam", "2025"], ["Camera", "2025"], ["Drive", "2025"],
  ["Old Phone", "2025"], ["Sapphire", "2025"], ["Repeat It", "2026"],
  ["Repeat It (2015 Version)", "2026"], ["Tu Mil Jaaye (From KING)", "2026"],
];

const collaborations = [
  { title: "Everything Has Changed", people: "Taylor Swift", note: "Faixa do álbum Red, de Taylor Swift (2012), com Ed Sheeran como convidado." },
  { title: "River", people: "Eminem", note: "Faixa do álbum Revival, de Eminem (2017), com participação de Ed Sheeran." },
];
const favorites = ["South of the Border", "Bam Bam", "You Need Me, I Don't Need You", "Don't", "I See Fire"];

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

  const album = albums.find((item) => item.name === selectedAlbum) ?? albums[0];
  const single = singles.find(([title]) => title === selectedSingle) ?? singles[0];
  const ep = eps.find(([title]) => title === selectedEp) ?? eps[0];
  const collaboration = collaborations.find((item) => item.title === selectedCollaboration) ?? collaborations[0];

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
              <div className="mt-12 border-t border-border pt-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Algumas favoritas</p>
                <div className="mt-3 flex flex-wrap gap-2">{favorites.map((song) => <span key={song} className="rounded-full border border-border px-3 py-2 text-sm">{song}</span>)}</div>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-primary/15" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Ed_Sheeran-6956_%28cropped%29.jpg" alt="Ed Sheeran" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl" />
              <p className="mt-3 text-center text-xs text-muted-foreground">Ed Sheeran · Spotlight</p>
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
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Categorias de músicas">
              {["Álbuns", "Singles", "EPs", "Colaborações"].map((item) => <button key={item} role="tab" aria-selected={musicSection === item} onClick={() => setMusicSection(item)} className={`rounded-full px-5 py-3 text-sm font-medium transition ${musicSection === item ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:border-primary"}`}>{item}</button>)}
            </div>
            {musicSection === "Álbuns" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="album-choice">Escolha um álbum</label>
              <select id="album-choice" value={selectedAlbum} onChange={(event) => setSelectedAlbum(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{albums.map((item) => <option key={item.name} value={item.name}>{item.name} ({item.year})</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">{album.year}</p><h2 className="mt-2 font-display text-4xl">{album.name}</h2><ol className="mt-8">{album.songs.map((song, i) => <li key={song} className="flex items-center gap-4 border-b border-border py-4"><span className="w-7 text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><span className="text-lg">{song}</span></li>)}</ol></div>
              <p className="mt-4 text-xs text-muted-foreground">Seleção de faixas para apresentar cada disco; não é a tracklist completa.</p>
            </>}
            {musicSection === "Singles" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="single-choice">Escolha um single</label>
              <select id="single-choice" value={selectedSingle} onChange={(event) => setSelectedSingle(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{singles.map(([title, year], i) => <option key={title + year + i} value={title}>{title} ({year})</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">{single[1]}</p><h2 className="mt-2 font-display text-4xl">{single[0]}</h2><p className="mt-4 text-muted-foreground">Single lançado por Ed Sheeran em {single[1]}.</p></div>
            </>}
            {musicSection === "EPs" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="ep-choice">Escolha um EP</label>
              <select id="ep-choice" value={selectedEp} onChange={(event) => setSelectedEp(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{eps.map(([title, year]) => <option key={title} value={title}>{title} ({year})</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">{ep[1]}</p><h2 className="mt-2 font-display text-4xl">{ep[0]}</h2><p className="mt-4 text-muted-foreground">EP / lançamento especial de Ed Sheeran, publicado em {ep[1]}.</p></div>
            </>}
            {musicSection === "Colaborações" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="collaboration-choice">Escolha uma colaboração</label>
              <select id="collaboration-choice" value={selectedCollaboration} onChange={(event) => setSelectedCollaboration(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{collaborations.map((item) => <option key={item.title} value={item.title}>{item.title} — {item.people}</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">Com {collaboration.people}</p><h2 className="mt-2 font-display text-4xl">{collaboration.title}</h2><p className="mt-4 text-muted-foreground">{collaboration.note}</p></div>
            </>}
          </section>
        )}

        {active === "Galeria" && (
          <section className="py-12">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Momentos em imagens</p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl">Galeria</h1>
            <div className="mt-10 grid gap-5 sm:grid-cols-2"><figure className="overflow-hidden rounded-3xl bg-card"><img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Ed_Sheeran-6956_%28cropped%29.jpg" alt="Retrato de Ed Sheeran" className="aspect-[4/5] w-full object-cover" /><figcaption className="p-4 text-sm text-muted-foreground">Retrato de Ed Sheeran</figcaption></figure><figure className="overflow-hidden rounded-3xl bg-card"><img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Ed_Sheeran_Concert%2C_Bangalore%2C_February_2025.jpg" alt="Ed Sheeran em apresentação ao vivo" className="aspect-[4/5] w-full object-cover" /><figcaption className="p-4 text-sm text-muted-foreground">Ed no palco</figcaption></figure></div>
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
