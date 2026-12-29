"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { asset } from "@/lib/asset";
import { despacho, grupos } from "@/lib/data";

const ENLACES = [["/despacho", "El despacho"], ["/mediacion", "Mediación"], ["/academico", "CIDEM Académico"], ["/preguntas", "Preguntas"]] as const;

const cerrarAlSalir = (e: React.FocusEvent<HTMLDetailsElement>) => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
};
const cerrarConEsc = (e: React.KeyboardEvent<HTMLDetailsElement>) => {
  if (e.key !== "Escape") return;
  e.currentTarget.open = false;
  e.currentTarget.querySelector("summary")?.focus();
};

export function Header() {
  const ruta = usePathname();
  const actual = (h: string) => (ruta.startsWith(h) ? ("page" as const) : undefined);
  return (
    <header className="relative z-20">
      {despacho.ejemplo && (
        <p className="oscuro bg-caoba px-4 py-2 text-center text-sm text-blanco">Versión de muestra: los datos de contacto y de registro son ejemplos.</p>
      )}
      <div className="relative border-b border-linea bg-blanco">
        <div className="contenedor flex items-center gap-6 py-3">
          <Link href="/" aria-label="CIDEM, inicio" className="mr-auto flex items-center gap-3">
            <img src={asset("/img/emblema-verde.svg")} alt="" width={56} height={56} className="size-13" />
            <span>
              <img src={asset("/img/cidem-verde.svg")} alt="" width={129} height={21} className="h-[21px] w-auto" />
              <span className="mt-1.5 block whitespace-nowrap text-[0.8rem] leading-tight text-gris">Abogados y mediación en Caracas</span>
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden xl:block" key={`e${ruta}`}>
            <ul className="flex items-center gap-6 whitespace-nowrap text-base">
              <li>
                <details className="group" onBlur={cerrarAlSalir} onKeyDown={cerrarConEsc}>
                  <summary className="flex min-h-12 items-center gap-2 hover:text-verde">
                    Servicios jurídicos
                    <svg viewBox="0 0 12 8" className="w-3 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m1 1 5 5 5-5" /></svg>
                  </summary>
                  <div className="absolute inset-x-0 top-full border-t-4 border-verde bg-blanco whitespace-normal shadow-[0_24px_48px_-12px_rgb(29_38_47/0.35)]"><div className="contenedor columns-3 gap-12 py-8">
                    {grupos.map((g) => (
                      <div key={g.titulo} className="mb-6 break-inside-avoid">
                        <p className="font-titulo font-semibold text-verde">{g.titulo}</p>
                        <ul>{g.servicios.map((s) => <li key={s.slug}><Link href={`/servicios/${s.slug}`} aria-current={actual(`/servicios/${s.slug}`)} className="block py-1 hover:underline aria-[current]:font-semibold">{s.nombre}</Link></li>)}</ul>
                      </div>
                    ))}
                    <Link href="/servicios" className="enlace">Ver todos los servicios</Link>
                  </div></div>
                </details>
              </li>
              {ENLACES.map(([h, t]) => <li key={h}><Link href={h} aria-current={actual(h)} className="flex min-h-12 items-center decoration-2 underline-offset-8 hover:text-verde aria-[current]:underline">{t}</Link></li>)}
            </ul>
          </nav>
          <Link href="/contacto" className="btn btn-caoba hidden whitespace-nowrap sm:inline-flex">Solicitar una consulta</Link>

          <details className="group xl:hidden" key={`m${ruta}`} onKeyDown={cerrarConEsc}>
            <summary className="flex min-h-12 items-center border border-pizarra px-4 font-semibold"><span className="group-open:hidden">Menú</span><span className="hidden group-open:inline">Cerrar</span></summary>
            <nav aria-label="Menú" className="absolute inset-x-0 top-full border-b-4 border-verde bg-blanco shadow-[0_24px_48px_-12px_rgb(29_38_47/0.35)]">
              <ul className="contenedor lista py-3">
                {[["/servicios", "Servicios jurídicos"] as const, ...ENLACES, ["/contacto", "Solicitar una consulta"] as const].map(([h, t]) => (
                  <li key={h} className="first:border-0"><Link href={h} aria-current={actual(h)} className="block text-lg aria-[current]:font-semibold">{t}</Link></li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
