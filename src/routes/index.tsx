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
  { name: "÷ (Divide)", year: "2017", songs: ["Castle on the Hill", "Shape of You", "Perfect", "Galway Girl"] },
  { name: "No.6 Collaborations Project", year: "2019", songs: ["Beautiful People", "I Don't Care", "South of the Border", "Take Me Back to London"] },
  { name: "= (Equals)", year: "2021", songs: ["Bad Habits", "Shivers", "Overpass Graffiti", "Visiting Hours"] },
  { name: "− (Subtract)", year: "2023", songs: ["Eyes Closed", "Boat", "Life Goes On", "Curtains"] },
  { name: "Autumn Variations", year: "2023", songs: ["American Town", "Plastic Bag", "Blue", "When Will I Be Alright"] },
  { name: "Play", year: "2025", songs: ["Azizam", "Old Phone", "Sapphire", "Camera"] },
];

const standaloneSongs = [
  { title: "I See Fire", note: "Canção criada para a trilha sonora de O Hobbit: A Desolação de Smaug (2013)." },
  { title: "All of the Stars", note: "Lançada na trilha sonora de A Culpa é das Estrelas (2014)." },
  { title: "Make It Rain", note: "Versão gravada por Ed para a série Sons of Anarchy (2014)." },
  { title: "Afterglow", note: "Single lançado em 2020, fora de um álbum de estúdio naquele momento." },
];

const collaborations = [
  { title: "Everything Has Changed", people: "Taylor Swift", note: "Dueto lançado no álbum Red (2012)." },
  { title: "Perfect Duet", people: "Beyoncé", note: "Versão em dueto de Perfect (2017)." },
  { title: "I Don\u0027t Care", people: "Justin Bieber", note: "Single em parceria lançado em 2019." },
  { title: "South of the Border", people: "Camila Cabello e Cardi B", note: "Faixa colaborativa do No.6 Collaborations Project (2019)." },
  { title: "Beautiful People", people: "Khalid", note: "Parceria lançada em 2019." },
  { title: "Take Me Back to London", people: "Stormzy", note: "Parceria lançada em 2019." },
  { title: "River", people: "Eminem", note: "Faixa de Eminem com participação de Ed Sheeran (2017)." },
  { title: "Merry Christmas", people: "Elton John", note: "Single natalino lançado em 2021." },
  { title: "2step (remix)", people: "Lil Baby", note: "Remix colaborativo lançado em 2022." },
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

  const album = albums.find((item) => item.name === selectedAlbum) ?? albums[0];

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
              {["Álbuns", "Músicas sem álbum", "Colaborações"].map((item) => <button key={item} role="tab" aria-selected={musicSection === item} onClick={() => setMusicSection(item)} className={`rounded-full px-5 py-3 text-sm font-medium transition ${musicSection === item ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:border-primary"}`}>{item}</button>)}
            </div>
            {musicSection === "Álbuns" && <>
              <label className="mt-8 block text-sm text-muted-foreground" htmlFor="album-choice">Escolha um álbum</label>
              <select id="album-choice" value={selectedAlbum} onChange={(event) => setSelectedAlbum(event.target.value)} className="mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3">{albums.map((item) => <option key={item.name} value={item.name}>{item.name} ({item.year})</option>)}</select>
              <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><p className="text-sm text-primary">{album.year}</p><h2 className="mt-2 font-display text-4xl">{album.name}</h2><ol className="mt-8">{album.songs.map((song, i) => <li key={song} className="flex items-center gap-4 border-b border-border py-4"><span className="w-7 text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><span className="text-lg">{song}</span></li>)}</ol></div>
              <p className="mt-4 text-xs text-muted-foreground">Lista com algumas faixas de cada álbum; não é a tracklist completa.</p>
            </>}
            {musicSection === "Músicas sem álbum" && <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><h2 className="font-display text-3xl">Lançamentos fora dos álbuns</h2><p className="mt-2 text-sm text-muted-foreground">Singles e músicas gravadas para trilhas sonoras que não fazem parte dos álbuns principais de estúdio.</p><ul className="mt-6">{standaloneSongs.map((song, i) => <li key={song.title} className="border-b border-border py-5"><div className="flex items-center gap-3"><span className="text-sm text-primary">{String(i + 1).padStart(2, "0")}</span><h3 className="text-lg font-semibold">{song.title}</h3></div><p className="mt-1 pl-8 text-sm text-muted-foreground">{song.note}</p></li>)}</ul></div>}
            {musicSection === "Colaborações" && <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10"><h2 className="font-display text-3xl">Ed com outros artistas</h2><p className="mt-2 text-sm text-muted-foreground">Parcerias, duetos e participações especiais.</p><ul className="mt-6">{collaborations.map((song, i) => <li key={song.title} className="border-b border-border py-5"><div className="flex flex-wrap items-baseline gap-x-3"><span className="text-sm text-primary">{String(i + 1).padStart(2, "0")}</span><h3 className="text-lg font-semibold">{song.title}</h3><span className="text-sm text-primary">com {song.people}</span></div><p className="mt-1 pl-8 text-sm text-muted-foreground">{song.note}</p></li>)}</ul></div>}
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
