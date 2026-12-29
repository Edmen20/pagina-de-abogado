import Link from "next/link";
import { asset } from "@/lib/asset";

export function Llamada({ titulo = "Cuéntenos qué ocurre", area }: { titulo?: string; area?: string }) {
  return (
    <section className="oscuro relative isolate overflow-hidden bg-pizarra text-blanco">
      <img src={asset("/img/avila.webp")} alt="" width={842} height={445} loading="lazy" className="absolute inset-0 -z-10 size-full object-cover object-[50%_25%] opacity-35" />
      <div className="contenedor flex flex-wrap items-center justify-between gap-8 py-16">
        <div className="max-w-xl"><h2 className="t2">{titulo}</h2><p className="mt-3 text-lg">En la primera consulta revisamos su situación y le explicamos qué opciones tiene.</p></div>
        <Link href={area ? `/contacto?area=${area}` : "/contacto"} className="btn btn-blanco">Solicitar una consulta</Link>
      </div>
    </section>
  );
}
