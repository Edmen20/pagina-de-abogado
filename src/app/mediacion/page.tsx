import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { Llamada } from "@/components/llamada";
import { asset } from "@/lib/asset";
import { metodos } from "@/lib/data";

export const metadata: Metadata = { title: "Mediación y resolución de conflictos", description: "Mediación, negociación, conciliación y arbitraje en Caracas como alternativa al proceso judicial." };

const FILAS = [
  ["¿Quién decide?", "Las propias partes", "Un juez"],
  ["¿Cómo se habla?", "En conversaciones facilitadas por un tercero imparcial", "Por escritos y audiencias"],
  ["¿Qué margen hay?", "Soluciones a la medida de ambas partes", "Lo que se pide en la demanda y permite la ley"],
  ["¿Cómo termina?", "Con un acuerdo firmado", "Con una sentencia, o con un acuerdo durante el proceso"],
] as const;

export default function Mediacion() {
  return (
    <>
      <Cabecera titulo="Resolver sin llegar a juicio"><p>Los medios alternativos permiten a las partes en disputa llegar a un acuerdo de forma más rápida, económica y flexible que un proceso judicial tradicional.</p></Cabecera>
      <section className="contenedor grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <img src={asset("/img/reunion.webp")} alt="La abogada conversa con un cliente en el despacho" width={842} height={840} className="w-full" />
        <div><h2 className="t2">Cuatro maneras de llegar a una solución</h2>
          <dl className="mt-8 space-y-6">{metodos.map(([t, d]) => <div key={t} className="border-l-4 border-verde pl-5"><dt className="font-titulo text-xl font-semibold">{t}</dt><dd className="mt-1">{d}</dd></div>)}</dl></div>
      </section>
      <section className="bg-niebla">
        <div className="contenedor py-16 sm:py-24">
          <h2 className="t2">Mediación y juicio, lado a lado</h2>
          <table className="mt-8 w-full border-collapse text-left max-sm:block max-sm:[&_tbody]:block max-sm:[&_tr]:block max-sm:[&_td]:block">
            <thead className="max-sm:sr-only"><tr className="border-b-4 border-verde font-titulo text-xl"><td /><th scope="col" className="py-3 pr-6">Mediación</th><th scope="col" className="py-3">Juicio</th></tr></thead>
            <tbody>{FILAS.map(([p, a, b]) => (
              <tr key={p} className="border-b border-linea align-top max-sm:py-5"><th scope="row" className="py-4 pr-6 font-semibold max-sm:block max-sm:py-0 max-sm:pb-2">{p}</th>
                <td className="py-4 pr-6 sm:w-[38%] max-sm:py-1"><span className="font-semibold text-verde sm:hidden">Mediación: </span>{a}</td>
                <td className="py-4 sm:w-[38%] max-sm:py-1"><span className="font-semibold sm:hidden">Juicio: </span>{b}</td></tr>))}
            </tbody>
          </table>
          <p className="mt-6 max-w-[65ch]">No todos los asuntos admiten mediación. Si el suyo debe ir a tribunales, se lo diremos desde el principio.</p>
        </div>
      </section>
      <Llamada titulo="¿Su caso se puede mediar?" />
    </>
  );
}
