import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { Llamada } from "@/components/llamada";
import { Retrato } from "@/components/retrato";
import { despacho } from "@/lib/data";

export const metadata: Metadata = { title: "El despacho", description: "Historia y forma de trabajar de CIDEM, despacho jurídico y centro de mediación en Caracas." };

export default function Despacho() {
  return (
    <>
      <Cabecera titulo="Abogados que también saben mediar"><p>{despacho.nombreLargo}, en Caracas.</p></Cabecera>
      <div className="contenedor grid gap-14 py-16 sm:py-24 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div><Retrato /></div>
        <div className="max-w-[62ch] space-y-12 text-lg [&_h2]:mb-4 [&_p+p]:mt-4">
          <section><h2 className="t2">Cómo empezó</h2>
            <p>CIDEM nació para promover la solución de controversias por medios alternativos. Su fundadora, con trayectoria en la mediación desde temprana edad, se inspiró en iniciativas internacionales que reconocen estos métodos como auxiliares del sistema de justicia.</p>
            <p>La pandemia de 2020 impulsó la consolidación del proyecto, siempre con la ciudadanía como protagonista.</p></section>
          <section><h2 className="t2">Cómo trabajamos</h2>
            <p>Nuestro equipo reúne a abogados de distintas áreas del derecho. Investigamos, analizamos, redactamos documentos y representamos a nuestros clientes en procedimientos legales.</p>
            <p>Colaboramos de forma interdisciplinaria, porque un mismo problema puede ser a la vez familiar, patrimonial y laboral.</p></section>
          <section><h2 className="t2">Qué puede esperar</h2>
            <p>Comunicación constante, respeto y un trato humano. Le diremos con claridad en qué punto está su caso y qué opciones tiene en cada momento.</p></section>
        </div>
      </div>
      <Llamada />
    </>
  );
}
