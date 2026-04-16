"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  const sections = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "case-studies", label: "Case Studies" },
    { id: "technologies", label: "Technologies" },
    { id: "contact", label: "Contact" },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => {
      const element = document.getElementById(sec.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-6xl mx-0 px-4 py-4 flex items-center justify-between">

       <div
         className="cursor-pointer select-none flex items-center gap-3"
         onClick={() => scrollToSection("hero")}
       >
         {/* 3D LAYERED GLOWING SHIELD */}
         <div className="relative">
           {/* Outer glow */}
           <div className="absolute inset-0 blur-2xl bg-cyan-500/25 rounded-full" />

           {/* Middle glow ring */}
           <div className="absolute inset-1 blur-xl bg-cyan-400/30 rounded-full" />

           {/* Shield icon */}
           <svg
             xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 32 32"
             className="w-11 h-11 relative z-10"
           >
             {/* Back shield (darker, gives depth) */}
             <path
               d="M16 3L26 8V15.5C26 21.5 21.8 26.5 16 29C10.2 26.5 6 21.5 6 15.5V8L16 3Z"
               fill="#02202A"
               stroke="#00E5FF"
               strokeWidth="1.4"
             />

             {/* Inner shield (brighter, 3D layer) */}
             <path
               d="M16 5.2L24 9.2V15.2C24 20 20.8 24.1 16 26.4C11.2 24.1 8 20 8 15.2V9.2L16 5.2Z"
               fill="url(#shieldGradient)"
               stroke="#4DFFFF"
               strokeWidth="1.2"
             />

             {/* Check / secure mark */}
             <path
               d="M12.5 15.5L15 18l4.5-5"
               stroke="#EFFFFF"
               strokeWidth="1.6"
               strokeLinecap="round"
               strokeLinejoin="round"
             />

             {/* Gradient definition */}
             <defs>
               <linearGradient id="shieldGradient" x1="10" y1="7" x2="22" y2="24">
                 <stop offset="0%" stopColor="#00F5FF" />
                 <stop offset="50%" stopColor="#007BFF" />
                 <stop offset="100%" stopColor="#001F3F" />
               </linearGradient>
             </defs>
           </svg>
         </div>

         {/* TEXT + TAGLINE */}
         <div className="leading-tight">
           <h1 className="text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.7)]">
             Ayanshu SecureTech
           </h1>
           <p className="text-xs text-slate-400 drop-shadow-[0_0_6px_rgba(0,255,255,0.4)]">
             Intelligent Security for a Connected World
           </p>
         </div>
       </div>







        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-slate-300">
          {sections.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`transition ${
                active === item.id
                  ? "text-cyan-400 font-semibold"
                  : "hover:text-cyan-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-slate-300 text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-4">
          {sections.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left transition ${
                active === item.id
                  ? "text-cyan-400 font-semibold"
                  : "text-slate-300 hover:text-cyan-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
