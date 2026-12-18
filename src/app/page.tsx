import { Hero } from "@/components/hero";
import { VimGame } from "@/components/vim-game";
import { HowItWorks } from "@/components/how-it-works";
import { type Lesson } from "@/hooks/use-vim-game";
import { LessonsGrid } from "@/components/lessons-grid";
import { LESSONS } from "@/utils/lessons";

const lesson: Lesson = {
    id: "horizontal-basic",
    title: "Movimiento horizontal basico",
    text: "const user = { name: \"ana\" }",
    sequence: ["w", "w", "b", "$"],
}

export default async function Home() {

  return (
      <main className="min-h-dvh">
        <Hero />
        <HowItWorks />
        <VimGame lesson={lesson} />

        <LessonsGrid lessons={LESSONS} />
        <footer className="mx-auto w-full max-w-3xl px-6 py-10 text-xs uppercase tracking-widest
        text-dim">
            vimsy — hecho para teclear, no para leer
        </footer>
      </main>

  );
}
