import React, { useState } from 'react';
import {
    Zap,
    Scissors,
    Database,
    LineChart,
    ArrowRight,
    Menu,
    X,
    CheckCircle2,
    Copy,
    DollarSign,
    Coins,
    Gauge,
    Layers,
    Repeat,
    Route,
    Archive,
    FileJson,
    Package,
    Ruler,
    Brain,
    ShieldCheck,
    BookOpen,
    ClipboardCheck,
    Sparkles,
    PhoneCall,
    Mail,
    Calendar,
    Check,
    TrendingDown,
    AlertTriangle,
    Target,
    ChevronRight
} from 'lucide-react';

// Custom animations for a 'premium' feel
const CustomStyles = () => (
    <style>{`
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 20px rgba(16,185,129,0.15); }
            50% { box-shadow: 0 0 40px rgba(16,185,129,0.35); }
        }
        .animate-pulse-glow { animation: pulseGlow 3s ease-in-out infinite; }
        @keyframes countUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-count-up { animation: countUp 0.6s ease-out; }
    `}</style>
);

// --- DATA ---

const CUT_METHODS = [
    {
        icon: <Gauge className="text-emerald-400" size={28} />,
        title: 'Context Window Discipline',
        desc: 'Every turn you keep in context is billed on every subsequent call. We prune stale turns, summarize mid-thread, and enforce a rolling window — often 40–70% savings on long chats.',
        stat: 'Avg. 58% context reduction'
    },
    {
        icon: <Scissors className="text-emerald-400" size={28} />,
        title: 'Verbosity & Tautology Removal',
        desc: 'Models pay tokens for hedging, filler, and restatement. "Please kindly note that it would be helpful if you could" becomes "Do this." We audit prompts for the stuff that adds length, not meaning.',
        stat: 'Prompt length −35%'
    },
    {
        icon: <Layers className="text-emerald-400" size={28} />,
        title: 'Synonym Collapse',
        desc: 'Prompts often stack "fast, quick, rapid, instant" thinking more words = more emphasis. They don\'t. We collapse synonym chains and replace with a single precise term.',
        stat: 'Minor — but compounds across thousands of calls'
    },
    {
        icon: <Repeat className="text-emerald-400" size={28} />,
        title: 'Example Deduplication',
        desc: 'Teams often paste 8 few-shot examples that demonstrate the same pattern. 2 well-chosen examples beat 8 redundant ones. We audit few-shot blocks and keep only what earns its tokens.',
        stat: 'Few-shot block −60%'
    },
    {
        icon: <Database className="text-emerald-400" size={28} />,
        title: 'RAG + Memory Architecture',
        desc: 'Instead of stuffing policies, docs, and history into every prompt, we retrieve only what\'s relevant. A well-built RAG layer turns 50k-token prompts into 4k-token prompts with no quality loss.',
        stat: 'Typical: 10× prompt reduction'
    },
    {
        icon: <Route className="text-emerald-400" size={28} />,
        title: 'Model Routing',
        desc: 'Not every task needs your top-tier model. We route simple classifications to cheap models, reasoning to premium — automatically. Same output quality, 3–5× cheaper on average.',
        stat: 'Mixed workload: 70% cost cut'
    },
    {
        icon: <Archive className="text-emerald-400" size={28} />,
        title: 'Prompt Caching',
        desc: 'System prompts and few-shot blocks don\'t change between calls, but you pay for them every time unless you cache. Cached input tokens cost ~10% of full rate on most providers.',
        stat: 'Stable prefix savings: 85–90%'
    },
    {
        icon: <FileJson className="text-emerald-400" size={28} />,
        title: 'Structured Output Schemas',
        desc: 'Free-form responses lead to re-asks, parse failures, and retry loops — every one billed. Enforce JSON schema / tool-use contracts and your retry budget disappears.',
        stat: 'Retry elimination: up to 90%'
    },
    {
        icon: <Package className="text-emerald-400" size={28} />,
        title: 'Batch Processing',
        desc: 'Thousands of small calls carry repeated system prompts and higher per-call overhead. Batch-mode APIs (Anthropic, OpenAI) cut costs ~50% for non-real-time work.',
        stat: '50% list-price discount'
    },
    {
        icon: <Ruler className="text-emerald-400" size={28} />,
        title: 'Output Length Caps',
        desc: 'Output tokens are typically 4–5× more expensive than input. Set max_tokens aggressively and prompt the model to be concise — runaway outputs are the #1 surprise line item.',
        stat: 'Caps avg. save 20%'
    }
];

const SPEND_MORE = [
    {
        icon: <Brain className="text-amber-400" size={28} />,
        title: 'Multi-Step Reasoning',
        desc: 'For complex analysis, chain-of-thought or extended thinking pays for itself in accuracy. Saving 2,000 reasoning tokens on a $50k contract review is penny-wise, pound-foolish.'
    },
    {
        icon: <ShieldCheck className="text-amber-400" size={28} />,
        title: 'High-Stakes Outputs',
        desc: 'Legal, medical, financial, compliance — use the premium model and a verification pass. The token cost is trivial next to the cost of one hallucinated answer.'
    },
    {
        icon: <BookOpen className="text-amber-400" size={28} />,
        title: 'Unusual / Niche Tasks',
        desc: 'When your task is outside the model\'s training sweet spot, well-crafted few-shot examples earn every token. Don\'t starve the model of context it genuinely needs.'
    },
    {
        icon: <ClipboardCheck className="text-amber-400" size={28} />,
        title: 'Evals & Verification',
        desc: 'Running a cheap verifier model over outputs catches errors before they hit users. The eval pass pays for itself the first time it blocks a bad answer in production.'
    }
];

const COMPARISONS = [
    {
        title: 'Trimming a bloated system prompt',
        description: 'Before: every word billed on every call. After: same behavior, fraction of the tokens.',
        before: `You are a helpful, friendly, and professional AI assistant.
Your goal is to assist the user with their queries in a kind,
thoughtful, courteous, and respectful manner. Please always
ensure that your responses are accurate, correct, factual,
and truthful. When you do not know the answer to a question,
please kindly let the user know that you do not have the
information rather than guessing or making something up.`,
        after: `You are a concise, accurate assistant.
If you don't know, say so — don't guess.`,
        savings: '−83.33% tokens'
    },
    {
        title: 'Replacing context stuffing with RAG',
        description: 'Before: paste the full 30-page policy doc into every call. After: retrieve the 2 relevant paragraphs.',
        before: `// Every request ships the entire policy bundle
const prompt = \`
SYSTEM: \${FULL_POLICY_DOC_30_PAGES}
COMPANY_HANDBOOK: \${HANDBOOK_120_PAGES}
FAQ: \${FAQ_ALL_500_ENTRIES}

User: \${userQuestion}
\`;`,
        after: `// Retrieve only what's relevant
const chunks = await vectorDB.query(userQuestion, { k: 3 });
const prompt = \`
SYSTEM: You answer from the provided policy excerpts.
EXCERPTS: \${chunks.join('\\n---\\n')}

User: \${userQuestion}
\`;`,
        savings: '−94% prompt size'
    },
    {
        title: 'Routing instead of defaulting to the biggest model',
        description: 'Before: every call hits the premium model. After: the right model for the job.',
        before: `// Every task → premium model
const res = await claude.complete({
  model: 'premium',
  messages
});`,
        after: `// Route by task type
const model = classify(task) === 'simple'
  ? 'haiku'        // fast & cheap
  : 'opus';        // reasoning
const res = await claude.complete({ model, messages });`,
        savings: '−72% blended cost'
    }
];

const PRICING_TIERS = [
    {
        name: 'Token Audit',
        price: '$499',
        cadence: 'one-time',
        tagline: 'Know exactly where your AI dollars are going.',
        features: [
            'Full review of your prompt library & usage logs',
            'Top 5 quick wins — ranked by $ savings',
            'Before/after token projections',
            'Written report + 30-min review call',
            '7-day async follow-up'
        ],
        cta: 'Start an Audit',
        highlight: false
    },
    {
        name: 'Coaching',
        price: '$299',
        cadence: '/ month',
        tagline: '1-on-1 AI optimization mentorship.',
        features: [
            'Two 45-min 1:1 sessions per month',
            'Async Slack/email prompt reviews (48h SLA)',
            'Quarterly roadmap & savings dashboard',
            'Prompt engineering playbook (updated monthly)',
            'Cancel anytime'
        ],
        cta: 'Book a Coaching Call',
        highlight: true,
        badge: 'MOST POPULAR'
    },
    {
        name: 'Embedded Consulting',
        price: '$2,499',
        cadence: '/ month',
        tagline: 'Hands-on help for teams shipping AI in production.',
        features: [
            'Weekly calls + shared Slack channel',
            'Hands-on prompt redesign & RAG architecture',
            'Model routing & caching implementation',
            'Team workshop (monthly, up to 10 seats)',
            'On-call prompt review for incidents'
        ],
        cta: 'Schedule a Discovery Call',
        highlight: false
    }
];

const ADDONS = [
    { icon: <Database size={18} />, name: 'Custom RAG build', price: 'from $1,500' },
    { icon: <BookOpen size={18} />, name: 'Team prompt library', price: 'from $800' },
    { icon: <Sparkles size={18} />, name: 'Live team workshop', price: '$600 / hour' },
    { icon: <ClipboardCheck size={18} />, name: 'Monthly eval suite', price: '$400 / month' },
    { icon: <Route size={18} />, name: 'Model routing layer', price: 'from $1,200' },
    { icon: <Archive size={18} />, name: 'Prompt caching setup', price: 'from $700' }
];

// --- COMPONENTS ---

const CodeBlock = ({ code, language, tone = 'default' }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const border = tone === 'before' ? 'border-rose-500/30' : tone === 'after' ? 'border-emerald-500/30' : 'border-slate-700';

    return (
        <div className={`relative group rounded-lg bg-slate-900 border ${border} overflow-hidden`}>
            <div className="flex justify-between items-center px-4 py-2 bg-slate-800/50 border-b border-slate-700">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{language}</span>
                <button
                    onClick={handleCopy}
                    className="text-slate-400 hover:text-emerald-400 transition-colors focus:outline-none"
                    title="Copy to clipboard"
                >
                    {copied ? <CheckCircle2 size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
            </div>
            <div className="p-4 overflow-x-auto">
                <pre className="font-mono text-sm text-slate-300 whitespace-pre">
                    <code>{code}</code>
                </pre>
            </div>
        </div>
    );
};

const SavingsDashboardMock = () => {
    return (
        <div className="rounded-xl overflow-hidden bg-[#0a0f18] shadow-2xl border border-slate-800 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center px-4 py-3 bg-slate-900 border-b border-slate-800">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="mx-auto text-xs font-mono text-slate-500">tokenlean — savings dashboard</div>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 space-y-5">
                <div>
                    <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">Monthly AI spend — before</div>
                    <div className="text-2xl text-rose-400 line-through">$14,238.42</div>
                </div>
                <div>
                    <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">Monthly AI spend — after</div>
                    <div className="text-3xl text-emerald-400 font-bold animate-count-up">$3,842.17</div>
                    <div className="text-xs text-emerald-400/80 mt-1">↓ 73% · saving $10,396 / mo</div>
                </div>
                <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between"><span className="text-slate-500">Context pruning</span><span className="text-emerald-400">−$3,104</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Model routing</span><span className="text-emerald-400">−$2,812</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">RAG migration</span><span className="text-emerald-400">−$2,441</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Prompt caching</span><span className="text-emerald-400">−$1,298</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Output length caps</span><span className="text-emerald-400">−$741</span></div>
                </div>
            </div>
        </div>
    );
};

const MethodCard = ({ method }) => (
    <div className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/30 transition-all">
        <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center mb-5 group-hover:bg-emerald-500/10 transition-colors">
            {method.icon}
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{method.title}</h3>
        <p className="text-slate-400 leading-relaxed mb-4">{method.desc}</p>
        <div className="text-xs font-mono text-emerald-400/80 px-3 py-1.5 rounded-md bg-emerald-500/5 border border-emerald-500/10 inline-block">
            {method.stat}
        </div>
    </div>
);

const SpendMoreCard = ({ item }) => (
    <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 hover:border-amber-500/30 transition-all">
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
            {item.icon}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
        <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
    </div>
);

const PricingCard = ({ tier, onBook }) => (
    <div className={`relative p-8 rounded-3xl border transition-all flex flex-col ${tier.highlight
        ? 'bg-gradient-to-b from-emerald-900/20 to-slate-900/40 border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.1)]'
        : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
        }`}>
        {tier.highlight && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold tracking-wider">
                {tier.badge}
            </div>
        )}
        <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{tier.tagline}</p>
        </div>
        <div className="mb-8">
            <span className="text-5xl font-bold text-white">{tier.price}</span>
            <span className="text-slate-500 ml-2">{tier.cadence}</span>
        </div>
        <ul className="space-y-3 mb-8 flex-1">
            {tier.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check size={18} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                </li>
            ))}
        </ul>
        <button
            onClick={onBook}
            className={`w-full py-3 rounded-xl font-semibold transition-all ${tier.highlight
                ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
                }`}
        >
            {tier.cta}
        </button>
    </div>
);

const BookingForm = () => {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: '',
        email: '',
        company: '',
        spend: '',
        painPoint: ''
    });

    const handleSubmit = () => {
        if (!form.name || !form.email) return;
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/30 text-center animate-count-up">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6 border border-emerald-500/30">
                    <CheckCircle2 size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">You're booked.</h3>
                <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
                    We'll email you within 1 business day with a calendar link. Bring one real prompt you'd like us to look at — we'll show you exactly where the tokens are going.
                </p>
            </div>
        );
    }

    return (
        <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800">
            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Your name</label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Work email</label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Company</label>
                    <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Acme Inc."
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Monthly AI spend</label>
                    <select
                        value={form.spend}
                        onChange={(e) => setForm({ ...form, spend: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-all"
                    >
                        <option value="">Select a range</option>
                        <option value="<1k">Under $1,000</option>
                        <option value="1-5k">$1,000 – $5,000</option>
                        <option value="5-25k">$5,000 – $25,000</option>
                        <option value="25-100k">$25,000 – $100,000</option>
                        <option value="100k+">$100,000+</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-2">What's your biggest token pain point?</label>
                    <textarea
                        value={form.painPoint}
                        onChange={(e) => setForm({ ...form, painPoint: e.target.value })}
                        placeholder="e.g. our prompts grew 4x when we added history and now every call is $0.30+"
                        rows={4}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
                    />
                </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
                <button
                    onClick={handleSubmit}
                    disabled={!form.name || !form.email}
                    className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${form.name && form.email
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                        : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                        }`}
                >
                    <Calendar size={18} />
                    Book Free 30-Min Consultation
                </button>
                <span className="text-xs text-slate-500">No credit card. No obligation. Just a conversation.</span>
            </div>
        </div>
    );
};

// --- MAIN APP ---

export default function App() {
    const [activeTab, setActiveTab] = useState('home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigate = (tab) => {
        setActiveTab(tab);
        setIsMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
            <CustomStyles />

            {/* NAVIGATION */}
            <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div
                            className="flex items-center space-x-2 cursor-pointer group"
                            onClick={() => navigate('home')}
                        >
                            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-mono font-bold text-slate-950 group-hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                <Coins size={18} />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">token<span className="text-emerald-400">lean</span></span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <button
                                onClick={() => navigate('home')}
                                className={`text-sm font-medium transition-colors hover:text-emerald-400 ${activeTab === 'home' ? 'text-emerald-400' : 'text-slate-400'}`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => navigate('methods')}
                                className={`text-sm font-medium transition-colors hover:text-emerald-400 ${activeTab === 'methods' ? 'text-emerald-400' : 'text-slate-400'}`}
                            >
                                Methods
                            </button>
                            <button
                                onClick={() => navigate('comparisons')}
                                className={`text-sm font-medium transition-colors hover:text-emerald-400 ${activeTab === 'comparisons' ? 'text-emerald-400' : 'text-slate-400'}`}
                            >
                                Before / After
                            </button>
                            <button
                                onClick={() => navigate('pricing')}
                                className={`text-sm font-medium transition-colors hover:text-emerald-400 ${activeTab === 'pricing' ? 'text-emerald-400' : 'text-slate-400'}`}
                            >
                                Pricing
                            </button>
                            <button
                                onClick={() => navigate('book')}
                                className={`text-sm font-medium transition-colors hover:text-emerald-400 flex items-center gap-1.5 ${activeTab === 'book' ? 'text-emerald-400' : 'text-slate-400'}`}
                            >
                                <PhoneCall size={14} />
                                Book a Call
                            </button>
                        </div>

                        <div className="hidden md:block">
                            <button onClick={() => navigate('book')} className="px-4 py-2 rounded-md bg-emerald-500 text-slate-950 text-sm font-semibold hover:bg-emerald-400 transition-all">
                                Free Consultation
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="p-2 text-slate-400 hover:text-white"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-1">
                        {['home', 'methods', 'comparisons', 'pricing', 'book'].map((t) => (
                            <button
                                key={t}
                                onClick={() => navigate(t)}
                                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium capitalize ${activeTab === t ? 'bg-slate-800 text-emerald-400' : 'text-slate-300 hover:bg-slate-800'}`}
                            >
                                {t === 'book' ? 'Book a Call' : t === 'comparisons' ? 'Before / After' : t}
                            </button>
                        ))}
                    </div>
                )}
            </nav>

            {/* MAIN */}
            <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-100px)]">

                {/* HOME */}
                {activeTab === 'home' && (
                    <div className="space-y-24 animate-in fade-in duration-500">
                        {/* Hero */}
                        <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 pt-10">
                            <div className="flex-1 space-y-8 text-center lg:text-left">
                                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
                                    <TrendingDown size={16} />
                                    <span>AI Token Billing Optimization &amp; Coaching</span>
                                </div>
                                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                                    Cut your AI bill in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">half.</span> Without cutting your results.
                                </h1>
                                <p className="text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                    Most teams spend 40–70% of their AI budget on tokens that add no value — bloated prompts, duplicated examples, context stuffing, and runaway outputs. We find the waste, we fix it, and we show you exactly when spending <em>more</em> tokens actually pays off.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                    <button onClick={() => navigate('book')} className="w-full sm:w-auto px-8 py-3 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 flex items-center justify-center space-x-2 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                                        <Calendar size={18} />
                                        <span>Book Free Consultation</span>
                                    </button>
                                    <button onClick={() => navigate('methods')} className="w-full sm:w-auto px-8 py-3 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-700 flex items-center justify-center space-x-2 transition-colors border border-slate-700">
                                        <span>See the Methods</span>
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4 text-sm text-slate-500">
                                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400" /> No credit card required</div>
                                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400" /> 30-min free call</div>
                                    <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400" /> Typical ROI &lt; 30 days</div>
                                </div>
                            </div>
                            <div className="flex-1 w-full max-w-lg lg:max-w-none">
                                <SavingsDashboardMock />
                            </div>
                        </section>

                        {/* Problem / Stats */}
                        <section className="py-12 border-t border-slate-800">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl font-bold text-white mb-4">The AI bill problem</h2>
                                <p className="text-slate-400 max-w-2xl mx-auto">Tokens are a silent budget killer. Every word counts — every time.</p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-8">
                                {[
                                    { icon: <AlertTriangle className="text-rose-400" size={32} />, stat: '40–70%', title: 'Wasted tokens', desc: 'Typical share of an enterprise AI bill going to bloated prompts, redundant context, and runaway outputs.' },
                                    { icon: <DollarSign className="text-amber-400" size={32} />, stat: '4–5×', title: 'Output cost multiplier', desc: 'Output tokens cost several times more than input. One uncapped response can eat a day\'s budget.' },
                                    { icon: <Target className="text-emerald-400" size={32} />, stat: '< 30 days', title: 'Typical ROI', desc: 'Most clients recoup the cost of an audit in the first billing cycle after the fixes ship.' }
                                ].map((f, i) => (
                                    <div key={i} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
                                        <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center mb-6">
                                            {f.icon}
                                        </div>
                                        <div className="text-3xl font-bold text-white mb-1">{f.stat}</div>
                                        <h3 className="text-lg font-semibold text-emerald-400 mb-3">{f.title}</h3>
                                        <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* How it works */}
                        <section className="py-12 border-t border-slate-800">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl font-bold text-white mb-4">How we work with you</h2>
                                <p className="text-slate-400">Three steps. No fluff.</p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-6">
                                {[
                                    { n: '1', title: 'Audit', desc: 'We review your prompts, logs, and architecture. You get a ranked list of the biggest waste in your pipeline.' },
                                    { n: '2', title: 'Optimize', desc: 'We redesign prompts, add RAG or caching where it helps, route traffic to the right model, and cap output bloat.' },
                                    { n: '3', title: 'Coach', desc: 'We train your team so the savings stick. No more token regressions sneaking in with the next feature.' }
                                ].map((s, i) => (
                                    <div key={i} className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800">
                                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl font-bold text-emerald-400 mb-5">
                                            {s.n}
                                        </div>
                                        <h3 className="text-xl font-semibold text-white mb-3">{s.title}</h3>
                                        <p className="text-slate-400 leading-relaxed">{s.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* CTA banner */}
                        <section className="py-12">
                            <div className="p-10 rounded-3xl bg-gradient-to-r from-emerald-900/30 to-cyan-900/20 border border-emerald-500/20 flex flex-col lg:flex-row items-center justify-between gap-8 animate-pulse-glow">
                                <div>
                                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">Curious what we'd find in your bill?</h3>
                                    <p className="text-slate-300">Book a free 30-minute call. Bring one real prompt — we'll show you the leaks.</p>
                                </div>
                                <button onClick={() => navigate('book')} className="whitespace-nowrap px-8 py-3 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 flex items-center gap-2 transition-colors">
                                    <Calendar size={18} />
                                    Book Free Consultation
                                </button>
                            </div>
                        </section>
                    </div>
                )}

                {/* METHODS */}
                {activeTab === 'methods' && (
                    <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500 space-y-20">
                        <div className="mb-12">
                            <h2 className="text-4xl font-bold text-white mb-4">Where the savings come from</h2>
                            <p className="text-lg text-slate-400 max-w-3xl">
                                Ten proven methods we apply across your stack. Some you'll fix in a week. Others (like RAG or model routing) are multi-week builds that keep paying dividends for years.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {CUT_METHODS.map((m, i) => (
                                <MethodCard key={i} method={m} />
                            ))}
                        </div>

                        {/* When to spend MORE */}
                        <div className="border-t border-slate-800 pt-16">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                                    <Sparkles size={20} className="text-amber-400" />
                                </div>
                                <h2 className="text-3xl font-bold text-white">When to spend <em>more</em> tokens</h2>
                            </div>
                            <p className="text-slate-400 mb-10 max-w-3xl">
                                Aggressive token cutting can hurt quality. A good optimization strategy also knows when the extra tokens are the cheapest part of the transaction.
                            </p>
                            <div className="grid md:grid-cols-2 gap-6">
                                {SPEND_MORE.map((item, i) => (
                                    <SpendMoreCard key={i} item={item} />
                                ))}
                            </div>
                        </div>

                        <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-emerald-900/20 to-cyan-900/20 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-2">Want this applied to your prompts?</h4>
                                <p className="text-slate-400">Start with a free 30-min consultation — no commitment.</p>
                            </div>
                            <button
                                onClick={() => navigate('book')}
                                className="whitespace-nowrap px-6 py-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 font-medium hover:bg-emerald-500/20 border border-emerald-500/30 transition-colors flex items-center gap-2"
                            >
                                Book a Call
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                )}

                {/* COMPARISONS */}
                {activeTab === 'comparisons' && (
                    <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
                        <div className="mb-12 text-center">
                            <h2 className="text-4xl font-bold text-white mb-4">Before / After</h2>
                            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                                Real patterns we see in client codebases. Same behavior — a fraction of the tokens.
                            </p>
                        </div>

                        <div className="space-y-12">
                            {COMPARISONS.map((c, idx) => (
                                <div key={idx} className="bg-slate-900/30 rounded-2xl p-6 lg:p-8 border border-slate-800">
                                    <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2">{c.title}</h3>
                                            <p className="text-slate-400">{c.description}</p>
                                        </div>
                                        <div className="whitespace-nowrap px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-sm">
                                            {c.savings}
                                        </div>
                                    </div>

                                    <div className="grid lg:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <div className="text-sm font-medium text-rose-400/80 ml-1 flex items-center">
                                                <AlertTriangle size={14} className="mr-1.5 inline" /> Before — the leak
                                            </div>
                                            <CodeBlock language="before" code={c.before} tone="before" />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="text-sm font-medium text-emerald-400/80 ml-1 flex items-center">
                                                <Zap size={14} className="mr-1.5 inline" /> After — lean version
                                            </div>
                                            <CodeBlock language="after" code={c.after} tone="after" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-emerald-900/20 to-cyan-900/20 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-2">See what your "before" looks like.</h4>
                                <p className="text-slate-400">We'll diff one of your prompts live on a free 15-min call.</p>
                            </div>
                            <button
                                onClick={() => navigate('book')}
                                className="whitespace-nowrap px-6 py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 flex items-center gap-2 transition-colors"
                            >
                                <Calendar size={16} />
                                Book Free Consultation
                            </button>
                        </div>
                    </div>
                )}

                {/* PRICING */}
                {activeTab === 'pricing' && (
                    <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500 space-y-20">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold text-white mb-4">Pricing</h2>
                            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                                Transparent. Cancel anytime. Most clients save more in month one than they pay us all year.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                            {PRICING_TIERS.map((t, i) => (
                                <PricingCard key={i} tier={t} onBook={() => navigate('book')} />
                            ))}
                        </div>

                        {/* Add-ons */}
                        <div className="border-t border-slate-800 pt-16">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                                    <Sparkles size={20} className="text-cyan-400" />
                                </div>
                                <h3 className="text-3xl font-bold text-white">Add-ons</h3>
                            </div>
                            <p className="text-slate-400 mb-8 max-w-2xl">Mix and match with any tier. Scoped per project — no surprise invoices.</p>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {ADDONS.map((a, i) => (
                                    <div key={i} className="flex items-center justify-between p-5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                                                {a.icon}
                                            </div>
                                            <span className="text-slate-200 font-medium">{a.name}</span>
                                        </div>
                                        <span className="text-sm font-mono text-slate-400">{a.price}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQ */}
                        <div className="border-t border-slate-800 pt-16">
                            <h3 className="text-3xl font-bold text-white mb-10 text-center">Common questions</h3>
                            <div className="max-w-3xl mx-auto space-y-4">
                                {[
                                    { q: 'What if we don\'t save enough to justify the cost?', a: 'On the Audit tier, if we can\'t identify at least 2× the audit fee in annual savings, we refund it. That\'s happened once in three years.' },
                                    { q: 'Do you work with our existing stack?', a: 'Yes. Claude, OpenAI, Gemini, open-weight models, LangChain, LlamaIndex, custom orchestration — we\'ve seen it all. We meet you where you are.' },
                                    { q: 'Is this just prompt rewriting?', a: 'No. Prompt work is one of ten levers. The biggest wins often come from RAG, caching, routing, and architecture — not from shorter prompts.' },
                                    { q: 'Can we just hire you for a one-time project?', a: 'Yes — the Token Audit tier is one-time. Most clients move to Coaching afterward to keep regressions from creeping back in.' }
                                ].map((f, i) => (
                                    <details key={i} className="group p-5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-colors">
                                        <summary className="flex items-center justify-between cursor-pointer text-white font-semibold">
                                            <span>{f.q}</span>
                                            <ChevronRight size={18} className="text-slate-500 group-open:rotate-90 transition-transform" />
                                        </summary>
                                        <p className="mt-3 text-slate-400 leading-relaxed">{f.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* BOOK */}
                {activeTab === 'book' && (
                    <div className="max-w-3xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
                        <div className="mb-12 text-center">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
                                <PhoneCall size={14} />
                                <span>Free 30-minute consultation</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4">Let's find your leaks.</h2>
                            <p className="text-lg text-slate-400 max-w-xl mx-auto">
                                On the call we'll review one real prompt or workflow from your stack and give you an honest take — even if the answer is "you're already pretty lean."
                            </p>
                        </div>

                        <BookingForm />

                        <div className="mt-10 grid sm:grid-cols-3 gap-4 text-center">
                            <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800">
                                <Calendar className="text-emerald-400 mx-auto mb-2" size={22} />
                                <div className="text-sm text-slate-300 font-medium">15 minutes</div>
                                <div className="text-xs text-slate-500">Quick and focused</div>
                            </div>
                            <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800">
                                <DollarSign className="text-emerald-400 mx-auto mb-2" size={22} />
                                <div className="text-sm text-slate-300 font-medium">Free</div>
                                <div className="text-xs text-slate-500">No credit card</div>
                            </div>
                            <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800">
                                <Mail className="text-emerald-400 mx-auto mb-2" size={22} />
                                <div className="text-sm text-slate-300 font-medium">Takeaway</div>
                                <div className="text-xs text-slate-500">2–3 actionable wins</div>
                            </div>
                        </div>
                    </div>
                )}

            </main>

            {/* FOOTER */}
            <footer className="bg-slate-950 border-t border-slate-800 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center font-mono font-bold text-emerald-500 text-xs">
                            <Coins size={14} />
                        </div>
                        <span className="text-slate-400 font-semibold">tokenlean</span>
                    </div>
                    <div className="text-slate-500 text-sm text-center">
                        We find the tokens you shouldn't be paying for.
                    </div>
                    <div className="flex space-x-4 text-slate-500 text-sm">
                        <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
                        <a href="mailto:hello@tokenlean.ai" className="hover:text-emerald-400 transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
