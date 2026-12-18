export default function Prose({ title, intro, sections }) {
  return (
    <div className="container-x max-w-3xl py-12"><h1 className="text-4xl font-extrabold">{title}</h1>{intro && <p className="mt-3 text-muted">{intro}</p>}
      <div className="mt-8 space-y-6">{sections.map(([h, t]) => <section key={h}><h2 className="text-xl font-bold">{h}</h2><p className="mt-1 text-sm leading-relaxed text-muted">{t}</p></section>)}</div></div>
  );
}
