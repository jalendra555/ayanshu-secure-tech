export default function CaseStudies() {
  const cases = [
    {
      title: "Web Application Penetration Testing",
      problem:
        "A fintech company faced repeated security warnings and potential data exposure risks.",
      solution:
        "Performed full OWASP-based penetration testing, identified critical vulnerabilities, and provided remediation guidance.",
      outcome:
        "All high‑risk issues resolved, improving security posture and passing compliance audits.",
    },
    {
      title: "Cloud Security Hardening (AWS)",
      problem:
        "A startup had misconfigured cloud resources, exposing sensitive endpoints.",
      solution:
        "Implemented IAM best practices, network segmentation, encryption, and continuous monitoring.",
      outcome:
        "Reduced attack surface by 80% and achieved secure cloud architecture.",
    },
    {
      title: "Enterprise Network Security Upgrade",
      problem:
        "A retail chain experienced frequent network intrusions and malware incidents.",
      solution:
        "Deployed firewalls, IDS/IPS, endpoint protection, and network segmentation.",
      outcome:
        "Zero major incidents reported in the following 12 months.",
    },
  ];

  return (
    <section id="case-studies" className="py-20 border-t border-slate-800">
      <h2 className="text-3xl font-semibold">Case Studies</h2>
      <p className="mt-3 text-slate-300 max-w-2xl">
        Real examples of how our cybersecurity expertise has helped businesses
        strengthen their digital defenses.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((item) => (
          <div
            key={item.title}
            className="p-5 rounded-lg bg-slate-900/40 border border-slate-800 hover:border-cyan-500 transition"
          >
            <h3 className="text-xl font-medium">{item.title}</h3>

            <p className="mt-3 text-sm text-slate-400">
              <span className="font-semibold text-slate-200">Problem:</span>{" "}
              {item.problem}
            </p>

            <p className="mt-3 text-sm text-slate-400">
              <span className="font-semibold text-slate-200">Solution:</span>{" "}
              {item.solution}
            </p>

            <p className="mt-3 text-sm text-slate-400">
              <span className="font-semibold text-slate-200">Outcome:</span>{" "}
              {item.outcome}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
