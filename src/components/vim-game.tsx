"use client"

import {type Lesson, useVimGame } from "@/hooks/use-vim-game";
import { Board } from "./board";


export function VimGame({ lesson }: {lesson: Lesson}) {
    const user = { name: "ana" }
    const game = useVimGame(lesson);
    return (
        <section>
            <header className="flex items-center justify-between font-mono">
                <h1 className="text-lg">{lesson.title}</h1>
                <span className="text-[#7ee787]">{game.timeLeft}s</span>
            </header>

            <Board text={lesson.text} cursor={game.cursor} target={game.target} />

            <div className="flex items-center justify-between font-mono text-sm text-[#8b949e]">
                <span>score {game.score}</span>
                <span>streak {game.streak}</span>
                <span>errors {game.errors}</span>
            </div>

            {game.status === "idle" && <button onClick={game.start}>start</button>}
            {game.status === "playing" && (
                <p className="font-mono text-sm">
                {game.sequence.map((m, i) => (
                    <span
                    key={i}
                    className={
                        i === game.targetIndex
                            ? "text-[#7ee787]"
                            : i < game.targetIndex
                                ? "text-[#8b949e] line-through"
                                : "text-[#8b949e]"
                    }
                    >
                    {m}{" "}
                    </span>
                ))}
                </p>
            )}
            {game.status === "won" && (
                <p className="font-mono text-[#7ee787]">
                won — {game.score} pts <button onClick={game.start}>again</button>
                </p>
            )}
            {game.status === "lost" && (
                <p className="font-mono text-[#d29922]">
                time — {game.score} pts <button onClick={game.start}>retry</button>
                </p>
            )}
            </section>
    )
}
