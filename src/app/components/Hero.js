import HeroBackground3D from "./HeroBackground3D";

export default function Hero() {
  return (
    <div
      id="hero"
      className="hero-wrapper relative min-h-screen flex items-center justify-center overflow-hidden"
    >

      {/* 3D BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <HeroBackground3D />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Protecting Your Digital World
        </h1>

        <p className="mt-4 max-w-xl text-slate-300 mx-auto">
          We provide advanced cybersecurity solutions including application
          security, system hardening, penetration testing, and cloud protection.
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <a
            href="#contact"
            className="px-5 py-2 bg-cyan-500 text-black rounded-md font-medium"
          >
            Request Security Assessment
          </a>

          <a
            href="#services"
            className="px-5 py-2 border border-slate-600 rounded-md"
          >
            View Services
          </a>
        </div>
      </div>

    </div>
  );
}
