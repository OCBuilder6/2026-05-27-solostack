'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function ProposalPage() {
  const [form, setForm] = useState({
    clientName: '',
    projectType: 'Web Design',
    description: '',
    budget: '$5K-$15K',
    timeline: '1 month',
    yourName: '',
  });
  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProposal('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setProposal(data.proposal || 'Error generating proposal.');
    } catch {
      setProposal('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatProposal = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.match(/^\d+\.\s+[A-Z]/)) return <h3 key={i} className="text-lg font-semibold text-slate-900 mt-6 mb-2">{line}</h3>;
      if (line.startsWith('- ') || line.startsWith('• ')) return <li key={i} className="text-slate-700 ml-4 mb-1">{line.replace(/^[-•]\s/, '')}</li>;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="text-slate-700 mb-2">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-600">SoloStack</Link>
          <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">← Back to home</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">AI Proposal Generator</h1>
          <p className="text-lg text-slate-600">Fill in the details below and get a complete, professional proposal in seconds.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Client Name</label>
                <input type="text" required value={form.clientName}
                  onChange={e => setForm({...form, clientName: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Acme Corp" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Your Name / Studio</label>
                <input type="text" required value={form.yourName}
                  onChange={e => setForm({...form, yourName: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Jane Smith Design" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Project Type</label>
                <select value={form.projectType} onChange={e => setForm({...form, projectType: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {['Web Design','Web Development','Brand Strategy','Copywriting','Consulting','UX/UI Design','Marketing','Other'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Budget Range</label>
                <select value={form.budget} onChange={e => setForm({...form, budget: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {['Under $5K','$5K–$15K','$15K–$50K','$50K–$100K','$100K+'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Timeline</label>
                <select value={form.timeline} onChange={e => setForm({...form, timeline: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                  {['1–2 weeks','1 month','2–3 months','3–6 months','6+ months'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Project Description</label>
              <textarea required value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                rows={5}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                placeholder="Describe what the client needs. E.g., 'Rebrand our SaaS product including new logo, color system, and website redesign. We need to appeal to enterprise buyers...'" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-4 px-8 rounded-xl transition-colors text-lg">
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Generating your proposal...
                </span>
              ) : 'Generate Proposal →'}
            </button>
          </form>
        </div>

        {proposal && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-900">Your Proposal</h2>
              <button onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                {copied ? '✓ Copied!' : '📋 Copy to clipboard'}
              </button>
            </div>
            <div className="prose prose-slate max-w-none">
              {formatProposal(proposal)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
