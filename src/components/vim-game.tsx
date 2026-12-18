"use client"

import { useVimGame } from "@/hooks/use-vim-game";
import { Board } from "./board";
import { Lesson } from "@/utils/lessons";

const BTN =
    "rounded border-2 border-neon px-5 py-2 text-sm uppercase tracking-[0.2em] text-neon " +
    "transition hover:bg-neon hover:text-void hover:shadow-[0_0_10px_var(--color-neon)] " +
    "active:translate-y-px cursor-pointer";

export function VimGame({ lesson }: {lesson: Lesson}) {
    const game = useVimGame(lesson);
    return (
        <section id="jugar" className="mx-auto flex w-full max-w-3xl scroll-mt-6 flex-col gap-4 p-6">
            <header className="flex items-end justify-between">
                <h1 className="text-sm uppercase tracking-[0.25em] text-dim">{lesson.title}</h1>
                <span className="text-2xl font-bold text-ice [text-shadow:0_0_5px_var(--color-ice)]">{game.timeLeft}s</span>
            </header>

            <Board text={lesson.text} cursor={game.cursor} target={game.target} start={game.start} />
            <div className="flex items-center justify-between border-y border-edge py-2 text-xs uppercase tracking-widest text-dim">
                <span >score <b className="text-neon tabular-nums [text-shadow:0_0_12px_var(--color-neon)]">{game.score}</b></span>
                <span>streak <b className="text-neon">{game.streak}</b></span>
                <span>errors {" "} <b key={game.errors} aria-live="polite" className={`inline-block text-warn ${game.errors > 0 ? "motion-safe:animate-shake" : ""}`}>{game.errors}</b></span>
            </div>

            <div className="flex min-h-14 items-center">
            {game.status === "idle" && <button className={BTN} onClick={game.start}>start</button>}
            {game.status === "playing" && (
                <p className="flex gap-2 text-lg">
                {game.sequence.map((m, i) => (
                    <span
                    key={i}
                    className={
                        i === game.targetIndex
                            ? "text-neon [text-shadow:0_0_10px_var(--color-neon)]"
                            : i < game.targetIndex
                                ? "text-dim line-through"
                                : "text-dim"
                    }
                    >
                    {m}{" "}
                    </span>
                ))}
                </p>
            )}
            {game.status === "won" && (
                <p className="flex items-center gap-4 text-ice [text-shadow:0_0_10px_var(--color-ice)]">
                won — {game.score} pts <button className={BTN} onClick={game.start}>again</button>
                </p>
            )}
            {game.status === "lost" && (
                <p className="flex items-center gap-4 text-warn">
                time — {game.score} pts <button className={BTN} onClick={game.start}>retry</button>
                </p>
            )}
            </div>
            </section>
    )
}
