import { preguntas } from "@/lib/data";

export function Preguntas({ cuantas = preguntas.length }: { cuantas?: number }) {
  return (
    <div className="border-b border-linea">
      {preguntas.slice(0, cuantas).map(([p, r]) => (
        <details key={p} className="group border-t border-linea">
          <summary className="flex items-center justify-between gap-6 py-5 font-titulo text-xl font-semibold hover:text-verde">
            {p}
            <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-verde" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M0 8h16" /><path d="M8 0v16" className="group-open:hidden" /></svg>
          </summary>
          <p className="max-w-[65ch] pb-6">{r}</p>
        </details>
      ))}
    </div>
  );
}
