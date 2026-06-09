export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded px-3 py-1 text-xs text-[#58a6ff] mb-6">
          developer-tools
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Find the Right Data Structure<br />
          <span className="text-[#58a6ff]">for Your Problem</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Describe your performance requirements and constraints. Get matched to obscure but optimal data structures with full implementation guides and code examples.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded transition-colors"
        >
          Get Access — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. Instant access.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { label: "Smart Questionnaire", desc: "Answer questions about ops, complexity, and constraints" },
          { label: "Curated Database", desc: "50+ obscure structures: van Emde Boas, Fibonacci heaps, HAMTs" },
          { label: "Implementation Guides", desc: "Copy-paste code in Python, C++, and TypeScript" },
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-[#58a6ff] font-semibold text-sm mb-2">{f.label}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited structure searches",
              "Full implementation guides",
              "Code examples in 3 languages",
              "Complexity comparison tables",
              "Priority email support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What makes this different from a Google search?",
              a: "Our questionnaire narrows down structures based on your exact operation mix and constraints, surfacing structures you'd never think to search for — like a van Emde Boas tree for integer keys or a skip list for concurrent access.",
            },
            {
              q: "What languages are the code examples in?",
              a: "Every implementation guide includes examples in Python, C++, and TypeScript. We focus on clarity and production-readiness, not toy examples.",
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel from your Lemon Squeezy dashboard at any time. You keep access until the end of your billing period.",
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Obscure Data Structure Finder. Built for engineers who care about performance.
      </footer>
    </main>
  )
}
