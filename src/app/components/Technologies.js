export default function Technologies() {
  const tools = [
    "Burp Suite",
    "Nessus",
    "Metasploit",
    "Wireshark",
    "Splunk",
    "OWASP ZAP",
    "Kali Linux",
    "Nmap",
    "AWS Security",
    "Azure Security Center",
    "GCP Security",
    "Fortinet",
    "Palo Alto",
  ];

  return (
    <section id="technologies" className="py-20 border-t border-slate-800">
      <h2 className="text-3xl font-semibold">Technologies & Tools</h2>
      <p className="mt-3 text-slate-300 max-w-2xl">
        We use industry‑leading tools and platforms to deliver reliable,
        scalable, and modern cybersecurity solutions.
      </p>

      <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {tools.map((tool) => (
          <div
            key={tool}
            className="p-4 rounded-lg bg-slate-900/40 border border-slate-800 text-center hover:border-cyan-500 transition"
          >
            <p className="text-sm font-medium text-slate-200">{tool}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
