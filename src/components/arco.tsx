/** El arco verde de la portada de CIDEM, que aquí también recuerda la falda del Ávila. */
export function Arco({ fondo = "var(--color-blanco)" }: { fondo?: string }) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-[clamp(5rem,15vw,13.5rem)] w-full overflow-hidden">
      <path className="arco" fill="var(--color-verde)" d="M0 52C300 -8 860 28 1440 176V260H0Z" />
      <path fill={fondo} d="M0 104C330 60 850 84 1440 221H0Z" />
    </svg>
  );
}
