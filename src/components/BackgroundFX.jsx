/**
 * Ambient page background: near-black canvas, a faint grid, and three slowly
 * drifting gradient blobs. Pure CSS animation (transform + opacity only) and
 * disabled entirely by prefers-reduced-motion.
 */
export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-ink-950" />

      <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_72%)]" />

      <div className="fx-blob-a absolute -left-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-accent-blue/20 blur-[110px]" />
      <div className="fx-blob-b absolute right-[-12rem] top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent-violet/20 blur-[120px]" />
      <div className="fx-blob-a absolute bottom-[-10rem] left-1/3 hidden h-[26rem] w-[26rem] rounded-full bg-accent-cyan/10 blur-[110px] sm:block" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(79,124,255,0.10),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-ink-950 to-transparent" />
    </div>
  );
}
