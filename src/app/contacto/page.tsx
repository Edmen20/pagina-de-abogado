import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { Datos } from "@/components/datos";
import { Formulario } from "@/components/formulario";
import { asset } from "@/lib/asset";
import { despacho } from "@/lib/data";

export const metadata: Metadata = { title: "Solicitar una consulta", description: "Contacte con CIDEM, despacho jurídico y centro de mediación en Caracas, Venezuela." };

export default function Contacto() {
  return (
    <>
      <Cabecera titulo="Solicitar una consulta"><p>Cuéntenos brevemente qué ocurre y cómo podemos llamarle.</p></Cabecera>
      <div className="contenedor grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <Formulario />
        <aside>
          <img src={asset("/img/avila.webp")} alt="Vista de Caracas y el Ávila desde el despacho" width={842} height={445} className="w-full" />
          <h2 className="mb-5 mt-8 text-2xl">{despacho.ciudad}</h2>
          <Datos />
        </aside>
      </div>
    </>
  );
}
