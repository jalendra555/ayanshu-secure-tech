export default function Services() {
  const services = [
    {
      title: "Application Security",
      description:
        "Secure SDLC, code review, SAST/DAST, API security, and vulnerability remediation.",
    },
    {
      title: "System Security",
      description:
        "OS hardening, endpoint protection, patching strategy, and configuration baselines.",
    },
    {
      title: "Network Security",
      description:
        "Firewalls, IDS/IPS, zero-trust architecture, and continuous network monitoring.",
    },
    {
      title: "Data Security",
      description:
        "Encryption, DLP, backup strategy, secure data lifecycle, and access control.",
    },
    {
      title: "Cloud Security",
      description:
        "AWS, Azure, GCP security posture, IAM, cloud monitoring, and compliance.",
    },
    {
      title: "Penetration Testing",
      description:
        "Web, mobile, API, and infrastructure penetration testing with detailed reporting.",
    },
    {
      title: "Compliance & Risk",
      description:
        "ISO 27001, GDPR, SOC2, NIST alignment, risk assessments, and governance.",
    },
  ];

  return (
    <section id="services" className="py-20 border-t border-slate-800">
      <h2 className="text-3xl font-semibold">Our Cybersecurity Services</h2>
      <p className="mt-3 text-slate-300 max-w-2xl">
        We deliver end‑to‑end digital security solutions to protect your
        applications, systems, networks, and data.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="p-5 rounded-lg bg-slate-900/40 border border-slate-800 hover:border-cyan-500 transition"
          >
            <h3 className="text-xl font-medium">{service.title}</h3>
            <p className="mt-2 text-sm text-slate-300">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
