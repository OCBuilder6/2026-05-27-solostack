import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-indigo-600">SoloStack</span>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <Link href="/proposal"
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium px-4 py-2 rounded-full mb-8">
              <span>Trusted by 4,200+ freelancers</span>
              <span className="text-amber-500">★★★★★</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Stop writing proposals from scratch.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              SoloStack generates professional proposals, scopes, and contracts in 60 seconds — so you focus on the work that actually pays.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/proposal"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-center text-lg">
                Generate Your First Proposal →
              </Link>
              <button className="border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold px-8 py-4 rounded-xl transition-colors text-lg">
                See an example
              </button>
            </div>
          </div>
          {/* Hero Visual */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-6 text-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="ml-2 text-slate-400 text-xs">proposal-acme-corp.pdf</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">S</div>
                <div>
                  <div className="font-semibold text-slate-900">Project Proposal</div>
                  <div className="text-slate-500 text-xs">Prepared for Acme Corp · May 2026</div>
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">Executive Summary</div>
                <div className="text-slate-600 leading-relaxed text-xs">We propose a comprehensive website redesign to modernize Acme Corp's digital presence, improve conversion rates by 35%, and establish a scalable design system for future growth...</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">Investment</div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 rounded-lg p-2">
                    <div className="text-xs text-slate-500">Design & Strategy</div>
                    <div className="font-semibold text-slate-900">$8,500</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2">
                    <div className="text-xs text-slate-500">Development</div>
                    <div className="font-semibold text-slate-900">$6,000</div>
                  </div>
                </div>
              </div>
              <div className="bg-indigo-50 rounded-lg p-3">
                <div className="text-xs font-semibold text-indigo-800">Total Investment: $14,500</div>
                <div className="text-xs text-indigo-600 mt-1">50% upfront · 50% on delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to win clients</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Stop losing billable time to admin. SoloStack handles the paperwork so you can focus on the work.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl mb-6">⚡</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">AI Proposal Generator</h3>
              <p className="text-slate-600 leading-relaxed">Write the brief, get the proposal. Describe your client's project and SoloStack generates a polished, client-ready proposal in seconds — executive summary, scope, pricing, and terms included.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-2xl mb-6">🎯</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Smart Scope Builder</h3>
              <p className="text-slate-600 leading-relaxed">Define deliverables, price correctly. Our scope builder helps you break down complex projects into clear deliverables — so you never undercharge or over-deliver again.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-2xl mb-6">📋</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Contract Templates</h3>
              <p className="text-slate-600 leading-relaxed">Legal-ready, pre-filled from your proposal. Generate airtight contracts instantly — pre-filled with your project details, payment terms, and IP clauses. No lawyer required.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">From brief to signed in minutes</h2>
            <p className="text-lg text-slate-600">Three simple steps between you and your next client win.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Describe the project</h3>
              <p className="text-slate-600 leading-relaxed">Fill in your client's name, project type, budget, and a brief description of what they need. Takes 60 seconds.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">AI generates your proposal</h3>
              <p className="text-slate-600 leading-relaxed">SoloStack writes a complete, professional proposal — tailored to your client, your industry, and your budget range.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Send it. Win it.</h3>
              <p className="text-slate-600 leading-relaxed">Review, tweak if needed, export as PDF, and send. Your proposal looks like it took days. It took seconds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, honest pricing</h2>
            <p className="text-lg text-slate-600">One good proposal pays for a year of SoloStack. Easily.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-1">Free</h3>
                <div className="text-4xl font-bold text-slate-900 mt-3">$0<span className="text-lg text-slate-500 font-normal">/mo</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                {['5 proposals/month', 'Basic templates', 'PDF export', 'Email support'].map(f => (
                  <li key={f} className="flex items-center gap-3 text-slate-600">
                    <span className="text-emerald-500 font-bold">✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link href="/proposal" className="block w-full text-center border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold py-3 rounded-xl transition-colors">
                Get started free
              </Link>
            </div>
            {/* Pro */}
            <div className="bg-indigo-600 rounded-2xl p-8 border border-indigo-600 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">Most Popular</span>
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-1">Pro</h3>
                <div className="text-4xl font-bold text-white mt-3">$29<span className="text-lg text-indigo-300 font-normal">/mo</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                {['Unlimited proposals', 'Custom branding', 'Contract templates', 'Client portal', 'Priority support'].map(f => (
                  <li key={f} className="flex items-center gap-3 text-indigo-100">
                    <span className="text-indigo-300 font-bold">✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link href="/proposal" className="block w-full text-center bg-white hover:bg-indigo-50 text-indigo-700 font-semibold py-3 rounded-xl transition-colors">
                Start Pro free trial
              </Link>
            </div>
            {/* Studio */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-1">Studio</h3>
                <div className="text-4xl font-bold text-slate-900 mt-3">$79<span className="text-lg text-slate-500 font-normal">/mo</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                {['All Pro features', 'Up to 5 team seats', 'White-label', 'Priority support', 'API access'].map(f => (
                  <li key={f} className="flex items-center gap-3 text-slate-600">
                    <span className="text-emerald-500 font-bold">✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link href="/proposal" className="block w-full text-center border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold py-3 rounded-xl transition-colors">
                Start Studio trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-indigo-600 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to win your next client?</h2>
          <p className="text-indigo-200 text-lg mb-10">Generate your first proposal in 60 seconds. No credit card required.</p>
          <Link href="/proposal"
            className="inline-block bg-white hover:bg-indigo-50 text-indigo-700 font-semibold px-10 py-4 rounded-xl transition-colors text-lg">
            Generate a Proposal Now →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xl font-bold text-indigo-400">SoloStack</span>
          <p className="text-slate-500 text-sm">© 2026 SoloStack. Built for the self-employed.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Terms</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
