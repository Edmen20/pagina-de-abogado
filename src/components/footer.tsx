import Link from "next/link";
import { asset } from "@/lib/asset";
import { despacho } from "@/lib/data";
import { Datos } from "./datos";

export function Footer() {
  return (
    <footer className="oscuro bg-pizarra text-blanco">
      <div className="contenedor grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr_1.3fr]">
        <div className="flex items-start gap-5">
          <img src={asset("/img/emblema-blanco.svg")} alt="" width={88} height={88} className="size-22" />
          <div>
            <img src={asset("/img/cidem-blanco.svg")} alt="CIDEM" width={160} height={26} className="mt-1" />
            <p className="mt-3 max-w-64 text-[0.95rem] leading-snug">{despacho.nombreLargo}</p>
            <p className="mt-3 text-sm opacity-80">RIF {despacho.rif}</p>
          </div>
        </div>
        <nav aria-label="Pie de página">
          <ul className="columns-2 gap-8 [&_a]:block [&_a]:py-1.5 [&_a:hover]:underline">
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/despacho">El despacho</Link></li>
            <li><Link href="/servicios">Servicios jurídicos</Link></li>
            <li><Link href="/mediacion">Mediación</Link></li>
            <li><Link href="/academico">CIDEM Académico</Link></li>
            <li><Link href="/preguntas">Preguntas frecuentes</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
            <li><Link href="/aviso-legal">Aviso legal</Link></li>
          </ul>
        </nav>
        <Datos />
      </div>
      <p className="contenedor border-t border-blanco/25 py-5 text-sm opacity-80">CIDEM, {despacho.ciudad}. El contenido de esta web es informativo y no sustituye una consulta legal.</p>
    </footer>
  );
}
