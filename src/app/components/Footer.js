export default function Footer() {
  return (
    <footer className="mt-0 border-t border-slate-800 py-10 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Brand */}
        <h2 className="text-xl font-semibold text-cyan-400">
          Ayanshu SecureTech
        </h2>

        {/* Quick Links */}
        <div className="mt-4 flex justify-center gap-6 text-slate-400 text-sm">
          <a href="#hero" className="hover:text-cyan-400 transition">Home</a>
          <a href="#services" className="hover:text-cyan-400 transition">Services</a>
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#case-studies" className="hover:text-cyan-400 transition">Case Studies</a>
          <a href="#technologies" className="hover:text-cyan-400 transition">Technologies</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>

        {/* Contact */}
        <p className="mt-4 text-slate-500 text-sm">
          Email: security@example.com | Phone: +971 52 303 2055
        </p>

        {/* Copyright */}
        <p className="mt-6 text-slate-600 text-xs">
          © {new Date().getFullYear()} Ayanshu SecureTech. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
