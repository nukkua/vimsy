const STEPS = [
    { n: "01", title: "teclea", body: "pulsa start y el tablero se enciende. el reloj corre." },
    { n: "02", title: "muévete", body: "cada paso de la secuencia es una tecla. una sola." },
    { n: "03", title: "encesta", body: "completa la secuencia antes de que se acabe el tiempo." },
];

export function HowItWorks() {
    return (
        <section id="como-funciona" className="mx-auto w-full max-w-4xl scroll-mt-6 px-6 py-12">
        <h2 className="mb-6 text-xs uppercase tracking-[0.25em] text-dim">cómo funciona</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
        {STEPS.map((s) => (
            <li key={s.n} className="border-t border-edge pt-4">
            <span className="text-xs tabular-nums text-neon">{s.n}</span>
            <h3 className="mt-2 text-sm uppercase tracking-[0.2em] text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-dim">{s.body}</p>
            </li>
        ))}
        </ol>
        </section>
    );
}
