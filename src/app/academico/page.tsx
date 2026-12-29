import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { Llamada } from "@/components/llamada";

export const metadata: Metadata = { title: "CIDEM Académico", description: "Cursos, talleres y asesoría en convivencia escolar y resolución de conflictos para colegios, universidades y comunidades." };

const PROGRAMAS = [
  ["Cursos y talleres", "Formación en derechos de niños, niñas y adolescentes, y en herramientas para resolver conflictos."],
  ["Manual de Convivencia Escolar", "Acompañamos a las unidades educativas en el diseño, la implementación y la ejecución de su manual."],
  ["Programas para comunidades", "Actividades que fomentan la inteligencia emocional, la autocrítica constructiva y el automejoramiento continuo."],
] as const;

export default function Academico() {
  return (
    <>
      <Cabecera titulo="Aprender a resolver conflictos"><p>CIDEM Académico lleva programas de resolución de conflictos a colegios, universidades y comunidades.</p></Cabecera>
      <div className="contenedor py-16 sm:py-24">
        <dl>{PROGRAMAS.map(([t, d]) => <div key={t} className="grid gap-2 border-t border-linea py-8 lg:grid-cols-2 lg:gap-16"><dt className="font-titulo text-3xl font-semibold leading-tight">{t}</dt><dd className="max-w-[58ch] text-lg">{d}</dd></div>)}</dl>
      </div>
      <Llamada titulo="¿Quiere llevarlo a su institución?" />
    </>
  );
}
