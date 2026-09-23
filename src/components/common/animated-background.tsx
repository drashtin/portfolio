"use client";

/**
 * Global backdrop for the light canvas: a faint grid, slow-drifting colour
 * washes and a soft top spotlight. Everything is kept very low contrast — on
 * white, anything stronger competes with the content. Purely decorative and
 * pointer-events-none so it never blocks UI.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      {/* colour washes */}
      <div className="absolute -left-40 top-[-10%] h-[36rem] w-[36rem] animate-float-slow rounded-full bg-accent/[0.06] blur-[140px]" />
      <div className="absolute -right-40 top-[20%] h-[34rem] w-[34rem] animate-float rounded-full bg-secondary/[0.06] blur-[140px]" />
      <div className="absolute bottom-[-15%] left-1/3 h-[30rem] w-[30rem] animate-float-slow rounded-full bg-sky-200/20 blur-[140px]" />

      {/* top spotlight */}
      <div className="absolute left-1/2 top-0 h-[40rem] w-[60rem] -translate-x-1/2 bg-radial-accent opacity-60" />

      {/* fade the washes out into the page before the footer */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
