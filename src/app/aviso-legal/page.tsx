import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { despacho } from "@/lib/data";

export const metadata: Metadata = { title: "Aviso legal y privacidad" };

const SECCIONES = [
  ["Titular", `${despacho.nombreLargo} (${despacho.nombre}), RIF ${despacho.rif}. Dirección: ${despacho.direccion}. Correo: ${despacho.correo}.`],
  ["Contenido informativo", "Los textos de esta web son de carácter general. No constituyen asesoría legal ni crean una relación entre abogado y cliente."],
  ["Sus datos", "Esta web no guarda lo que escribe en el formulario. El mensaje se prepara en su navegador y solo llega al despacho si usted lo envía por WhatsApp, que aplica su propia política de privacidad."],
  ["Cookies", "No usamos cookies, analítica ni publicidad."],
] as const;

export default function Aviso() {
  return (
    <>
      <Cabecera titulo="Aviso legal y privacidad" />
      <div className="contenedor max-w-7xl space-y-10 py-16 sm:py-20">{SECCIONES.map(([t, d]) => <section key={t} className="max-w-[65ch]"><h2 className="mb-2 text-2xl">{t}</h2><p>{d}</p></section>)}</div>
    </>
  );
}
