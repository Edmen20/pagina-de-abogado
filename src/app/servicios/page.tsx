import type { Metadata } from "next";
import Link from "next/link";
import { Cabecera } from "@/components/cabecera";
import { Llamada } from "@/components/llamada";
import { grupos } from "@/lib/data";

export const metadata: Metadata = { title: "Servicios jurídicos", description: "Áreas de práctica de CIDEM en Caracas: familia, sucesiones, civil, mercantil, laboral, inmobiliario, penal y más." };

export default function Servicios() {
  return (
    <>
      <Cabecera titulo="Servicios jurídicos"><p>Asesoramos, redactamos, negociamos y representamos a personas, familias y empresas. Según el asunto, trabajamos con abogados colaboradores.</p></Cabecera>
      <div className="contenedor py-8 sm:py-14">
        {grupos.map((g) => (
          <section key={g.titulo} className="grid gap-6 border-b border-linea py-10 last:border-0 lg:grid-cols-[0.5fr_1fr] lg:gap-16">
            <h2 className="text-3xl text-verde">{g.titulo}</h2>
            <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {g.servicios.map((s) => <li key={s.slug}><h3 className="text-xl"><Link href={`/servicios/${s.slug}`} className="underline decoration-linea decoration-2 underline-offset-4 hover:decoration-verde">{s.nombre}</Link></h3><p className="mt-2">{s.resumen}</p></li>)}
            </ul>
          </section>
        ))}
      </div>
      <Llamada titulo="¿No sabe qué área le corresponde?" />
    </>
  );
}
