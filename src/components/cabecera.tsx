/** Título de las páginas interiores. */
export function Cabecera({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <section className="oscuro bg-verde text-blanco">
      <div className="contenedor grid gap-6 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <h1 className="t1">{titulo}</h1>
        {children && <div className="max-w-xl text-lg">{children}</div>}
      </div>
    </section>
  );
}
