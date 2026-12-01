import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ed Sheeran — Vida, Música e Discografia" },
      { name: "description", content: "Conheça a trajetória de Ed Sheeran: da infância em Suffolk aos estádios lotados, com discografia, maiores sucessos e curiosidades." },
      { property: "og:title", content: "Ed Sheeran — Vida, Música e Discografia" },
      { property: "og:description", content: "A trajetória, os álbuns matemáticos e os maiores sucessos de Ed Sheeran." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const albums = [
  { symbol: "+", name: "Plus", year: "2011", note: "A estreia com “The A Team” e “Lego House”." },
  { symbol: "×", name: "Multiply", year: "2014", note: "“Thinking Out Loud” e “Photograph” o tornam global." },
  { symbol: "÷", name: "Divide", year: "2017", note: "“Shape of You” vira uma das músicas mais ouvidas da história." },
  { symbol: "=", name: "Equals", year: "2021", note: "“Bad Habits” e “Shivers” em clima de pista." },
  { symbol: "−", name: "Subtract", year: "2023", note: "O disco mais íntimo, escrito após um ano de perdas." },
  { symbol: "Play", name: "Play", year: "2025", note: "Um novo capítulo, com influências do mundo todo." },
];

const timeline = [
  { year: "1991", text: "Nasce em 17 de fevereiro, em Halifax, Inglaterra, e cresce em Framlingham, Suffolk." },
  { year: "2008", text: "Muda-se para Londres e toca em centenas de pequenos shows por ano." },
  { year: "2011", text: "Lança o EP No.5 Collaborations Project e assina com a Asylum Records." },
  { year: "2015", text: "Vence o Grammy de Canção do Ano com “Thinking Out Loud”." },
  { year: "2019", text: "A ÷ Tour termina como a turnê de maior bilheteria da história até então." },
  { year: "2023", text: "Lança dois álbuns no mesmo ano: Subtract e Autumn Variations." },
];

const hits = ["Shape of You", "Perfect", "Thinking Out Loud", "Photograph", "Bad Habits", "Castle on the Hill", "Shivers", "The A Team"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl">Ed Sheeran</span>
        <nav className="hidden gap-6 text-sm text-muted-foreground sm:flex">
          <a href="#historia" className="hover:text-primary">História</a>
          <a href="#discografia" className="hover:text-primary">Discografia</a>
          <a href="#sucessos" className="hover:text-primary">Sucessos</a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-12">
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-primary">Cantor · Compositor · Ruivo de Suffolk</p>
        <h1 className="font-display text-6xl leading-[0.95] sm:text-8xl">
          Um violão,<br />um pedal de loop<br /><span className="text-primary italic">e o mundo inteiro.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          Ed Sheeran transformou shows em pubs de Londres em estádios lotados — sozinho no palco, construindo cada música camada por camada.
        </p>
        <div className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-border pt-8">
          {[["4", "Grammys"], ["150M+", "discos vendidos"], ["1", "pedal de loop"]].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-4xl text-primary">{n}</div>
              <div className="text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="historia" className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-5xl">A história</h2>
          <ol className="mt-12 space-y-8">
            {timeline.map((t) => (
              <li key={t.year} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-6 border-b border-border pb-8">
                <span className="font-display text-2xl text-primary">{t.year}</span>
                <p className="text-lg">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="discografia" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-5xl">A discografia matemática</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">Cada álbum principal leva o nome de um símbolo — uma das marcas registradas de Ed.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <article key={a.name} className="group rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary">
              <div className="font-display text-7xl text-primary">{a.symbol}</div>
              <h3 className="mt-6 text-xl font-semibold">{a.name} <span className="text-muted-foreground">· {a.year}</span></h3>
              <p className="mt-2 text-muted-foreground">{a.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sucessos" className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-5xl">Maiores sucessos</h2>
          <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {hits.map((h, i) => (
              <li key={h} className="flex items-baseline gap-4 border-b border-primary-foreground/20 py-4">
                <span className="text-sm opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground">
        Site de fã, sem vínculo oficial com Ed Sheeran.
      </footer>
    </div>
  );
}
