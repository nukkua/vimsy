import { MOTIONS } from "@/utils/vim-motions";

export function Hero() {
    return (
        <section className="mx-auto w-full max-w-4xl px-6 pt-16 pb-10 sm:pt-24">
            <h1 className="text-4xl font-bold leading-tight text-ice [text-shadow:0_0_28px_var(--color-ice)] sm:text-5xl">aprende vim <br/> jugando </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-dim">
                Treinta segundos, un tablero, siete teclas. Sin instalar nada,
                sin configurar nada — solo el movimiento que te falta.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
                <a
                href="#jugar"
                className="rounded border-2 border-neon bg-neon px-5 py-2 text-sm uppercase
                tracking-[0.2em] text-void transition hover:shadow-[0_0_16px_var(--color-neon)]"
                >jugar ahora</a>
                <a
                href="#como-funciona"
                className="rounded border-2 border-edge px-5 py-2 text-sm uppercase tracking-[0.2em]
                text-dim transition hover:border-ice hover:text-ice"
                >cómo funciona</a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-2">
                {MOTIONS.map((m) => (
                    <kbd key={m} className="rounded border border-edge bg-panel px-2 py-1 text-xs text-dim">
                        {m}
                    </kbd>
                ))}
                <span className="ml-2 text-xs uppercase tracking-widest text-dim">lo que vas a teclear</span>
            </div>


        </section>
    )
}
