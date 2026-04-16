export default function About() {
  return (
    <section id="about" className="py-20 border-t border-slate-800">
      <h2 className="text-3xl font-semibold">About Us</h2>

      <p className="mt-4 text-slate-300 max-w-3xl">
        We are a cybersecurity-focused company dedicated to protecting digital
        assets, securing applications, and strengthening system defenses. Our
        mission is to help businesses stay ahead of evolving cyber threats with
        modern, reliable, and scalable security solutions.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="p-5 rounded-lg bg-slate-900/40 border border-slate-800">
          <h3 className="text-xl font-medium">Our Approach</h3>
          <p className="mt-2 text-sm text-slate-300">
            We follow a proactive, risk-based security methodology that includes
            continuous monitoring, secure development practices, and
            industry‑standard frameworks such as NIST, ISO 27001, and OWASP.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-slate-900/40 border border-slate-800">
          <h3 className="text-xl font-medium">Certifications</h3>
          <p className="mt-2 text-sm text-slate-300">
            Our team holds globally recognized certifications including CEH,
            OSCP, CISSP, CompTIA Security+, and ISO 27001 Lead Implementer.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-slate-900/40 border border-slate-800">
          <h3 className="text-xl font-medium">Experience</h3>
          <p className="mt-2 text-sm text-slate-300">
            With years of experience in application security, penetration
            testing, cloud security, and enterprise risk management, we have
            helped organizations across finance, healthcare, retail, and
            technology sectors.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-slate-900/40 border border-slate-800">
          <h3 className="text-xl font-medium">Our Values</h3>
          <p className="mt-2 text-sm text-slate-300">
            Integrity, confidentiality, and reliability are at the core of our
            operations. We believe in delivering transparent, measurable, and
            long‑term security improvements.
          </p>
        </div>
      </div>
    </section>
  );
}
