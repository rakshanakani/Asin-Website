/**
 * WearVibe — Animated Background Effect
 * Subtle floating gradient orbs and animated grid mesh behind page content.
 */
export default function AnimatedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #0A0A0A 1px, transparent 1px), linear-gradient(to bottom, #0A0A0A 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Floating ambient orbs */}
      <div
        className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full blur-3xl opacity-25 animate-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(255,107,53,0.45) 0%, rgba(255,107,53,0) 70%)',
          animationDuration: '8s',
        }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-20 animate-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(0,255,135,0.38) 0%, rgba(0,255,135,0) 70%)',
          animationDuration: '11s',
          animationDelay: '2s',
        }}
      />
      <div
        className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 animate-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(255,107,53,0.32) 0%, rgba(10,10,10,0) 70%)',
          animationDuration: '13s',
          animationDelay: '4s',
        }}
      />
    </div>
  );
}
