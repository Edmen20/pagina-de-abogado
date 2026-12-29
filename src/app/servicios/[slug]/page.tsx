import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cabecera } from "@/components/cabecera";
import { Llamada } from "@/components/llamada";
import { grupos, servicios } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => servicios.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = servicios.find((x) => x.slug === slug);
  return { title: s?.nombre, description: s && `${s.nombre} en Caracas. ${s.resumen}` };
}

export default async function Pagina({ params }: Props) {
  const { slug } = await params;
  const grupo = grupos.find((g) => g.servicios.some((x) => x.slug === slug));
  const s = grupo?.servicios.find((x) => x.slug === slug);
  if (!grupo || !s) notFound();
  const otros = grupo.servicios.filter((x) => x !== s);
  return (
    <>
      <Cabecera titulo={s.nombre}><p>{s.resumen}</p></Cabecera>
      <div className="contenedor grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div className="max-w-[62ch]">
          {s.texto.map((t) => <p key={t} className="mb-5 text-xl leading-relaxed">{t}</p>)}
          <h2 className="mb-4 mt-12 text-3xl">En qué le ayudamos</h2>
          <ul className="lista text-lg">{s.ayuda.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
        <div className="space-y-10">
          <section className="bg-niebla p-7 sm:p-9">
            <h2 className="text-2xl">Para la primera consulta</h2>
            <p className="mt-3">Si los tiene a mano, traiga estos documentos. Si le falta alguno, podemos empezar igual.</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-verde">{s.traer.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
          <nav aria-label="Otras áreas">
            {otros.length > 0 && <><h2 className="text-2xl">{grupo.titulo}</h2><ul className="my-4 space-y-2">{otros.map((o) => <li key={o.slug}><Link href={`/servicios/${o.slug}`} className="underline underline-offset-4 hover:text-verde">{o.nombre}</Link></li>)}</ul></>}
            <Link href="/servicios" className="enlace">Ver todos los servicios</Link>
          </nav>
        </div>
      </div>
      <Llamada area={s.slug} />
    </>
  );
}
