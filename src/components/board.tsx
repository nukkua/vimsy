"use client"
import { useEffect } from "react";

type BoardProps = {
    text: string;
    cursor: number;
    target: number;
    start: () => void;
};

export function Board({ text, cursor, target, start }: BoardProps) {
    useEffect(() => {}, [])
    return (
      <pre className="whitespace-pre-wrap rounded-md border-2 border-neon/50 bg-panel p-5 font-mono text-lg leading-relaxed text-ink shadow-[0_0_20px_-8px_var(--color-neon),inset_0_0_40px_-28px_var(--color-neon)]">
        {text.split("").map((char, i) => {
          const isCursor = i === cursor;
          const isTarget = i === target;
          return (
            <span
              key={i}
              className={`
                transition-[color,background-color,box-shadow] duration-150 ease-out ${
                isCursor
                  ? "bg-neon text-void shadow-[0_0_10px_var(--color-neon)]"
                  : isTarget
                    ? "bg-ice/25 text-ice underline decoration-ice decoration-2 underline-offset-4"
                    : ""
                }`}
            >
              {char}
            </span>
          );
        })}
      </pre>
    );
  }
