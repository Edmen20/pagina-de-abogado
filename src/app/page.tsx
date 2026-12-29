import Link from "next/link";
import { Arco } from "@/components/arco";
import { Llamada } from "@/components/llamada";
import { Preguntas } from "@/components/preguntas";
import { Retrato } from "@/components/retrato";
import { asset } from "@/lib/asset";
import { grupos, metodos, pasos } from "@/lib/data";

export default function Inicio() {
  return (
    <>
      <section className="oscuro relative overflow-hidden bg-pizarra text-blanco">
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%]">
          <img src={asset("/img/reunion.webp")} alt="La abogada conversa con un cliente en su despacho de Caracas, con el Ávila tras la ventana" width={842} height={840} fetchPriority="high" className="h-[22rem] w-full object-cover object-[50%_60%] sm:h-[30rem] lg:h-full lg:object-[40%_50%]" />
        </div>
        <div className="contenedor relative">
          <div className="pb-32 pt-10 sm:pb-40 lg:w-[50%] lg:pb-64 lg:pr-12 lg:pt-24">
            <h1 className="t1"><span className="block">Primero el acuerdo.</span> <span className="block">Si hace falta, el juicio.</span></h1>
            <p className="mt-6 max-w-[34rem] text-lg sm:text-xl sm:leading-relaxed">Somos un despacho jurídico en Caracas. Le asesoramos, negociamos por usted y le representamos ante los tribunales.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contacto" className="btn btn-blanco">Solicitar una consulta</Link>
              <Link href="/servicios" className="btn btn-borde">Ver servicios jurídicos</Link>
            </div>
          </div>
        </div>
        <Arco />
      </section>

      <section className="contenedor grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="t2">Un conflicto legal no tiene por qué empezar en un tribunal</h2>
          <p className="mt-6 max-w-[60ch] text-lg">Una separación, una herencia o un contrato incumplido afectan a personas que muchas veces tendrán que seguir tratándose. Por eso buscamos primero una solución que ambas partes puedan aceptar.</p>
          <p className="mt-4 max-w-[60ch] text-lg">Y cuando el tribunal es el camino correcto, también le representamos allí.</p>
        </div>
        <ol className="relative">
          {pasos.map(([t, d], i) => (
            <li key={t} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-8 last:pb-0 not-last:before:absolute not-last:before:left-6 not-last:before:top-12 not-last:before:bottom-0 not-last:before:w-0.5 not-last:before:bg-verde">
              <span className="grid size-12 place-items-center rounded-full border-4 border-verde font-titulo text-lg font-semibold text-verde" aria-hidden="true">{i + 1}</span>
              <div className="pt-2"><h3 className="text-xl">{t}</h3><p className="mt-1 max-w-[55ch]">{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-niebla">
        <div className="contenedor py-16 sm:py-24">
          <h2 className="t2 max-w-2xl">¿En qué podemos ayudarle?</h2>
          <p className="mt-4 max-w-[60ch] text-lg">Atendemos todas estas áreas desde Caracas. Si no sabe cuál le corresponde, cuéntenos el caso y le orientamos.</p>
          <div className="mt-10 gap-14 sm:columns-2 lg:columns-3">
            {grupos.map((g) => (
              <div key={g.titulo} className="mb-10 break-inside-avoid">
                <h3 className="pb-2 text-2xl text-verde">{g.titulo}</h3>
                <ul>
                  {g.servicios.map((s) => <li key={s.slug} className="border-t border-linea"><Link href={`/servicios/${s.slug}`} className="block py-2.5 font-medium underline-offset-4 hover:text-verde hover:underline">{s.nombre}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="oscuro overflow-hidden bg-verde text-blanco">
        <div className="contenedor grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <img src={asset("/img/emblema-blanco.svg")} alt="Emblema de CIDEM: dos personas se dan la mano sobre la mesa y una tercera, la que media, las une" width={520} height={515} loading="lazy" className="mx-auto w-64 sm:w-80 lg:w-full lg:max-w-[30rem]" />
          <div>
            <h2 className="t2">Dos partes, y alguien que las acerca</h2>
            <p className="mt-5 max-w-[58ch] text-lg">Es lo que dibuja nuestro emblema y el origen de CIDEM, pionero en Venezuela en los medios alternativos de resolución de conflictos.</p>
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {metodos.map(([t, d]) => <div key={t}><dt className="font-titulo text-xl font-semibold">{t}</dt><dd className="mt-1">{d}</dd></div>)}
            </dl>
            <Link href="/mediacion" className="btn btn-blanco mt-9">Conocer la mediación</Link>
          </div>
        </div>
      </section>

      <section className="contenedor grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <div className="lg:order-last"><Retrato /></div>
        <div>
          <h2 className="t2">Un despacho que nació de la mediación</h2>
          <p className="mt-6 max-w-[60ch] text-lg">La fundadora de CIDEM se formó en la mediación desde temprana edad. En 2020, con la pandemia, el proyecto se consolidó con un objetivo: que las personas tengan un papel protagónico en la solución de sus propios conflictos.</p>
          <p className="mt-4 max-w-[60ch] text-lg">Hoy reúne a abogados de distintas áreas que trabajan de forma interdisciplinaria, y lleva la resolución de conflictos a colegios, universidades y comunidades.</p>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3"><Link href="/despacho" className="enlace">Conocer el despacho</Link><Link href="/academico" className="enlace">Ver CIDEM Académico</Link></p>
        </div>
      </section>

      <section className="contenedor grid gap-8 pb-16 sm:pb-24 lg:grid-cols-[0.6fr_1fr] lg:gap-20">
        <div><h2 className="t2">Antes de la primera consulta</h2><p className="mt-4"><Link href="/preguntas" className="enlace">Ver todas las preguntas</Link></p></div>
        <Preguntas cuantas={4} />
      </section>
      <Llamada />
    </>
  );
}
