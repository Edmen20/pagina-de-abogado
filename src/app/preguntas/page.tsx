import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { Llamada } from "@/components/llamada";
import { Preguntas } from "@/components/preguntas";

export const metadata: Metadata = { title: "Preguntas frecuentes", description: "Dudas habituales sobre la mediación, los acuerdos y la primera consulta con un abogado en Caracas." };

export default function Pagina() {
  return (
    <>
      <Cabecera titulo="Preguntas frecuentes" />
      <div className="contenedor py-16 sm:py-20"><div className="max-w-4xl"><Preguntas /></div></div>
      <Llamada titulo="¿Tiene otra pregunta?" />
    </>
  );
}
