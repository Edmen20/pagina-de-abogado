import { asset } from "@/lib/asset";
import { abogada } from "@/lib/data";

export function Retrato() {
  return (
    <figure>
      <img src={asset("/img/abogada.webp")} alt={`${abogada.nombre} en su despacho, con el Ávila detrás`} width={682} height={768} loading="lazy" className="w-full" />
      <figcaption className="border-b-4 border-verde py-4">
        <span className="block font-titulo text-xl font-semibold">{abogada.nombre}</span>
        <span className="text-gris">Abogada de CIDEM{abogada.inpreabogado && `, Inpreabogado ${abogada.inpreabogado}`}</span>
        {abogada.estudios && <span className="block text-gris">{abogada.estudios}</span>}
      </figcaption>
    </figure>
  );
}
