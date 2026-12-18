import { VimGame } from "@/components/vim-game";
import { type Lesson } from "@/hooks/use-vim-game";

const lesson: Lesson = {
    id: "horizontal-basic",
    title: "Movimiento horizontal basico",
    text: "const user = { name: \"ana\" }",
    sequence: ["w", "w", "b", "$"],
}

export default async function Home() {

  return (
      <main className="min-h-dvh bg-[#0b0e11] text-[#e6edf3] font-mono">
        <VimGame lesson={lesson} />
      </main>

  );
}
