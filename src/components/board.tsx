type BoardProps = {
    text: string;
    cursor: number;
    target: number;
};

export function Board({ text, cursor, target }: BoardProps) {
    return (
      <pre className="whitespace-pre-wrap rounded border border-[#30363d] bg-[#0d1117] p-4 font-mono text-lg
leading-relaxed">
        {text.split("").map((char, i) => {
          const isCursor = i === cursor;
          const isTarget = i === target;
          return (
            <span
              key={i}
              className={
                isCursor
                  ? "bg-[#e6edf3] text-[#0b0e11]"
                  : isTarget
                    ? "bg-[#d29922]/40 underline decoration-[#d29922] decoration-2"
                    : undefined
              }
            >
              {char}
            </span>
          );
        })}
      </pre>
    );
  }
