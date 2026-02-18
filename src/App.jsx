import React, { useState, useMemo, useEffect } from 'react';
import {
  BarChart3,
  Settings,
  Users,
  Zap,
  TrendingUp,
  Target,
  Clock,
  CheckCircle2,
  ArrowRight,
  Info,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  GraduationCap,
  Briefcase,
  ExternalLink,
  Truck,
  Stethoscope,
  Sparkles,
  Rocket
} from 'lucide-react';

const App = () => {
  const [scores, setScores] = useState(new Array(6).fill(0));

  const categories = [
    {
      title: "Sales (Field Force)",
      icon: <Users className="w-5 h-5" />,
      manual: "Doctor call lists based on seniority. MR routes planned by memory or static spreadsheets.",
      aiFirst: "AI dynamically optimizes MR routes and predicts 'Best Time to Call' for high-prescribing physicians."
    },
    {
      title: "Marketing & Campaigns",
      icon: <Sparkles className="w-5 h-5" />,
      manual: "Campaigns take 4-6 weeks for creative/medico-legal approval. One-size-fits-all content.",
      aiFirst: "Generative AI produces personalized, brand-compliant digital content and localized campaigns in days."
    },
    {
      title: "Product Launch Velocity",
      icon: <Rocket className="w-5 h-5" />,
      manual: "Generic launch kits for all regions. Slow detailing updates based on monthly field feedback.",
      aiFirst: "Hyper-local launch strategies with AI-driven detaining content tailored to regional physician habits."
    },
    {
      title: "Distribution & Ops",
      icon: <Truck className="w-5 h-5" />,
      manual: "C&F stockouts managed reactively. High levels of near-expiry returns and distribution gaps.",
      aiFirst: "AI predicts demand spikes at regional hubs and automatically flags potential stockouts 14 days in advance."
    },
    {
      title: "Finance & Leakage",
      icon: <BarChart3 className="w-5 h-5" />,
      manual: "Revenue forecasting based on last year. Manual audits for dealer discounts and margin leakage.",
      aiFirst: "AI flags margin leakage in real-time and provides 95% accurate predictive cash flow visibility."
    },
    {
      title: "HR & MR Training (L&D)",
      icon: <GraduationCap className="w-5 h-5" />,
      manual: "Manual MR hiring/onboarding. Training is via static PPTs and 'tick-box' compliance videos.",
      aiFirst: "AI-driven talent matching and interactive role-play bots for practicing physician objections."
    }
  ];

  const totalScore = useMemo(() => scores.reduce((a, b) => a + b, 0), [scores]);

  const getRiskLevel = () => {
    if (totalScore === 0) return null;
    if (totalScore <= 12) return {
      label: "Critical Compliance & Revenue Risk",
      color: "bg-red-50 text-red-700 border-red-200",
      icon: <ShieldAlert className="w-6 h-6" />,
      desc: "Your speed-to-market is compromised. Manual campaign cycles and reactive distribution allow faster competitors to capture doctor mindshare."
    };
    if (totalScore <= 20) return {
      label: "Growth Stagnation Risk",
      color: "bg-amber-50 text-amber-700 border-amber-200",
      icon: <ShieldQuestion className="w-6 h-6" />,
      desc: "You have basic digitization, but lack 'Content Velocity' and 'Predictive Logistics'. You are likely losing 15-20% potential EBITDA."
    };
    return {
      label: "Pharma AI-Enabled",
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: <ShieldCheck className="w-6 h-6" />,
      desc: "You have achieved high detailing precision. Expanding Gen-AI to marketing creative will further widen your competitive lead."
    };
  };

  const risk = getRiskLevel();

  const handleScore = (index, value) => {
    const newScores = [...scores];
    newScores[index] = value;
    setScores(newScores);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Container - Simulated A4 Width */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl min-h-screen border-x border-slate-200">

        {/* SECTION 1 — HEADER */}
        <header className="bg-[#0F1F2E] text-white p-10 md:p-16 text-center">
          <div className="inline-block px-3 py-1 mb-6 border border-slate-500 rounded text-xs font-bold tracking-widest uppercase text-slate-400">
            Indian Pharma & Life Sciences CXO Resource
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">
            Is Your Pharma Business <span className="text-[#D97706]">AI-Ready?</span>
          </h1>
          <p className="text-xl text-slate-300 font-medium mb-2">
            A 10-Minute Self-Assessment for Mid-Sized Indian Pharma CXOs
          </p>
          <p className="text-slate-400 italic">
            AI-first pharma firms launch brands 40% faster and reduce marketing costs by 30% — within months.
          </p>
        </header>

        {/* SECTION 2 — THE COMPETITIVE REALITY */}
        <section className="p-10 border-b border-slate-100">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-[#0F1F2E] mb-4">Why This Matters for Pharma</h2>
              <ul className="space-y-4 text-slate-600">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D97706] shrink-0" />
                  <span><strong>Campaign Velocity:</strong> In a competitive market, being first to a doctor's digital feed is critical.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>Manual content pipelines are <strong>bottlenecks</strong>. AI-enabled systems <strong>accelerate launches</strong>.</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
                <div className="text-3xl font-extrabold text-[#0F1F2E] mb-1">+40%</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Launch Speed</div>
              </div>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
                <div className="text-3xl font-extrabold text-[#D97706] mb-1">-25%</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Content Cost</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — AI-FIRST DIAGNOSTIC GRID */}
        <section className="p-10">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold text-[#0F1F2E]">Score Your Business</h2>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              1 (Manual) &rarr; 5 (AI-First)
            </div>
          </div>

          <div className="space-y-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="group border border-slate-100 rounded-xl overflow-hidden hover:border-[#D97706]/30 transition-colors">
                <div className="flex flex-col md:flex-row">
                  <div className="bg-slate-50 p-5 md:w-1/4 border-r border-slate-100 flex md:flex-col items-center md:items-start gap-3">
                    <div className="p-2 bg-white rounded shadow-sm text-[#0F1F2E]">
                      {cat.icon}
                    </div>
                    <span className="font-bold text-[#0F1F2E] text-sm leading-tight">{cat.title}</span>
                  </div>

                  <div className="flex-1 p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Traditional Method</div>
                      <p className="text-sm text-slate-500 leading-tight">{cat.manual}</p>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#D97706] uppercase mb-1">AI-Leveraged</div>
                      <p className="text-sm text-slate-700 font-medium leading-tight">{cat.aiFirst}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50/50 p-5 md:w-1/5 flex items-center justify-center border-l border-slate-100">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          onClick={() => handleScore(idx, num)}
                          className={`w-8 h-8 rounded text-xs font-bold transition-all ${scores[idx] === num
                              ? 'bg-[#0F1F2E] text-white shadow-lg scale-110'
                              : 'bg-white border border-slate-200 text-slate-400 hover:border-[#D97706]'
                            }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4 — YOUR RISK LEVEL */}
        <section className="p-10 bg-slate-50 border-y border-slate-200">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="text-center md:text-left">
              <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Readiness Score</div>
              <div className="text-6xl font-black text-[#0F1F2E]">{totalScore}<span className="text-2xl text-slate-300">/30</span></div>
            </div>

            <div className="flex-1 w-full">
              {!risk ? (
                <div className="p-8 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400 gap-3">
                  <Info className="w-5 h-5" />
                  <span className="font-medium italic">Complete the assessment to see your Pharma AI risk profile.</span>
                </div>
              ) : (
                <div className={`p-6 rounded-xl border-2 transition-all duration-500 ${risk.color}`}>
                  <div className="flex items-center gap-4 mb-3">
                    {risk.icon}
                    <h3 className="text-2xl font-black uppercase tracking-tight">{risk.label}</h3>
                  </div>
                  <p className="font-medium text-lg leading-snug">{risk.desc}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 5 — EVIDENCE FROM PHARMA PEERS */}
        <section className="p-10">
          <h2 className="text-2xl font-bold text-[#0F1F2E] mb-8 text-center uppercase tracking-tight">Evidence From Indian Pharma</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 border border-slate-100 rounded-xl bg-white shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 bg-[#0F1F2E] text-white text-[10px] font-bold uppercase">Launch Success</div>
              <h4 className="font-bold text-[#0F1F2E] mb-2 pr-12">Emerging Cardio Leader</h4>
              <p className="text-sm text-slate-500 mb-4 italic">Used Gen-AI for content creation and launch readiness.</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm font-bold text-slate-700">
                  <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>3.5x Faster Detailing Content Generation</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                  <span>25% increase in Early-Prescription Adoption</span>
                </div>
              </div>
            </div>

            <div className="p-6 border border-slate-100 rounded-xl bg-white shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 bg-[#D97706] text-white text-[10px] font-bold uppercase">Marketing ROI</div>
              <h4 className="font-bold text-[#0F1F2E] mb-2 pr-12">Mid-Size Gynaecology Firm</h4>
              <p className="text-sm text-slate-500 mb-4 italic">Deployed AI for automated physician engagement content.</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm font-bold text-slate-700">
                  <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>45% reduction in Agency Creative Costs</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                  <span>+12% Doctor Engagement on Digital Detailing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 — WHAT AN AI-FIRST AUDIT DELIVERS */}
        <section className="bg-[#0F1F2E] text-white p-10 md:p-14">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">The Pharma AI Audit</h2>
            <p className="text-slate-400">Identify revenue leakage and speed-to-market gaps in 3 weeks.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[#D97706] font-bold uppercase tracking-widest text-xs mb-4">Pharma Focus Areas</h4>
              <ul className="space-y-3">
                {["Campaign creation bottlenecks", "Launch content readiness", "MR detailing efficacy", "Distribution leakage check", "Compliance risk automation"].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm border-b border-slate-700 pb-2 italic text-slate-300">
                    <span className="text-[#D97706] shrink-0">✔</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-[#D97706]" /> Your ROI Roadmap
              </h4>
              <ul className="space-y-4 mb-6">
                <li className="text-sm font-medium">• Content Velocity Pilot Plan</li>
                <li className="text-sm font-medium">• Launch Optimization Strategy</li>
                <li className="text-sm font-medium">• 90-Day Implementation Blueprint</li>
              </ul>
              <div className="text-xs text-slate-400 border-t border-slate-700 pt-4">
                <strong>Audit Timeline:</strong> 2–3 weeks <br />
                No massive IT overhaul required to start.
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="p-10 md:p-16 text-center">
          <h2 className="text-3xl font-bold text-[#0F1F2E] mb-4">Accelerate Your Pharma Growth</h2>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto">
            Schedule a structured AI-First Discovery Session for Life Sciences. We identify the ROI before you commit capital.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
            <a
              href="https://calendly.com/support-lyq/ai-strategy-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#D97706] hover:bg-[#B45309] text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform active:scale-95 flex items-center justify-center gap-3"
            >
              Schedule Strategy Audit
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="https://www.growthaspire.com/ai-bootcamp-business"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white border-2 border-[#0F1F2E] text-[#0F1F2E] hover:bg-slate-50 px-8 py-4 rounded-full font-bold text-lg transition-all transform active:scale-95 flex items-center justify-center gap-3"
            >
              Pharma AI Bootcamp
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          <p className="mt-12 text-xs font-bold text-slate-400 uppercase tracking-widest">
            AI-First Readiness Scorecard™ (Pharma Edition) &copy; 2024
          </p>
        </section>
      </div>

      {/* Floating Action Bar (Mobile only) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 md:hidden flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
        <div>
          <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-tight">PHARMA SCORE</span>
          <span className="text-xl font-black text-[#0F1F2E]">{totalScore}/30</span>
        </div>
        <a
          href="https://calendly.com/support-lyq/ai-strategy-audit"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#0F1F2E] text-white px-5 py-2.5 rounded-lg font-bold text-sm"
        >
          Book Audit
        </a>
      </div>
    </div>
  );
};

export default App;