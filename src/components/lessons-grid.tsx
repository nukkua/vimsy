import type { Lesson } from "@/utils/lessons";

export function LessonsGrid({ lessons }: { lessons: Lesson[] }) {
    return (
        <section id="lecciones" className="mx-auto w-full max-w-4xl scroll-mt-6 px-6 py-12">
        <h2 className="mb-6 text-xs uppercase tracking-[0.25em] text-dim">lecciones</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
        {lessons.map((lesson) => (
            <li key={lesson.id}>
                <a
                href="#jugar"
                className="block rounded border border-edge bg-panel p-4 transition
                hover:border-neon hover:shadow-[0_0_12px_-4px_var(--color-neon)]"
                >
                    <span className="text-sm text-ink">{lesson.title}</span>
                    <span className="mt-1 block text-xs text-dim">
                    {lesson.sequence.length} movimientos
                    </span>
                </a>
            </li>
        ))}
        </ul>
        </section>
    );
}
