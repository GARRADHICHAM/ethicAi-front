"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";

/* ──────────────────────────────────────────────────────────────────
   Icons
─────────────────────────────────────────────────────────────────── */
function Shield({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}
function Check({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
function Cross({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
function Arrow({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Navbar — glass, scroll-aware
─────────────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl border-b border-black/5 shadow-[0_1px_30px_-12px_rgba(0,0,0,0.2)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-violet-600 grid place-items-center text-white shadow-lg shadow-violet-600/30">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-semibold text-[17px] tracking-tight text-gray-900">EthicAI</span>
          <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-violet-100 text-violet-700 rounded-md">v0.2</span>
        </a>
        <div className="hidden md:flex items-center gap-9 text-[13.5px] font-medium text-gray-600">
          <a href="#features" className="hover:text-violet-600 transition-colors">Fonctionnalités</a>
          <a href="#how" className="hover:text-violet-600 transition-colors">Démo</a>
          <a href="#pricing" className="hover:text-violet-600 transition-colors">Tarifs</a>
          <a href="#aiact" className="hover:text-violet-600 transition-colors">EU AI Act</a>
        </div>
        <a
          href="#pricing"
          className="group inline-flex items-center gap-1.5 px-4 py-2 bg-gray-900 text-white text-[13.5px] font-medium rounded-lg hover:bg-violet-600 transition-colors duration-300"
        >
          Installer
          <Arrow className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </nav>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Audit panel mockup (the product, shown in hero)
─────────────────────────────────────────────────────────────────── */
function ScoreGauge({ score = 30 }: { score?: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = score / 100;
  const stroke = score >= 80 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  return (
    <div className="relative w-[132px] h-[132px] shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 132 132">
        <circle cx="66" cy="66" r={r} fill="none" stroke="#27272a" strokeWidth="10" />
        <circle
          cx="66" cy="66" r={r} fill="none" stroke={stroke} strokeWidth="10"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-3xl font-bold text-white leading-none">{score}</div>
          <div className="text-[10px] text-zinc-500 mt-1">/ 100</div>
        </div>
      </div>
    </div>
  );
}

function AuditMockup() {
  const rows = [
    { label: "Détection de biais", status: "Flagged", ok: false, detail: "EOD 0.462" },
    { label: "Explicabilité SHAP", status: "OK", ok: true, detail: "6 features" },
    { label: "Robustesse", status: "Flagged", ok: false, detail: "−19.3%" },
    { label: "Conformité EU AI Act", status: "3 / 12", ok: false, detail: "Art. 10, 15" },
  ];
  return (
    <div className="relative w-full max-w-[460px]">
      {/* glow */}
      <div className="absolute -inset-6 bg-violet-500/20 blur-3xl rounded-full" />
      <div className="relative rounded-2xl bg-[#0d0d12] border border-white/10 shadow-2xl shadow-black/50 overflow-hidden glow-border">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 h-10 bg-white/[0.03] border-b border-white/5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-[11px] text-zinc-500 font-mono">EthicAI · loan_approval.py</span>
        </div>
        {/* body */}
        <div className="p-5">
          <div className="flex items-center gap-5 mb-5">
            <ScoreGauge score={30} />
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-medium mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                Non recommandé pour la prod
              </div>
              <p className="text-[12.5px] text-zinc-400 leading-relaxed">
                Le groupe <span className="text-white font-medium">FEMALE</span> est correctement identifié{" "}
                <span className="text-red-400 font-medium">48%</span> du temps vs{" "}
                <span className="text-white font-medium">95%</span> pour MALE.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-2.5">
                  <span className={`grid place-items-center w-5 h-5 rounded-full ${r.ok ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
                    {r.ok ? <Check className="w-3 h-3" /> : <Cross className="w-3 h-3" />}
                  </span>
                  <span className="text-[12.5px] text-zinc-300">{r.label}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] text-zinc-500 font-mono">{r.detail}</span>
                  <span className={`text-[11px] font-medium ${r.ok ? "text-emerald-400" : "text-red-400"}`}>{r.status}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-4 w-full py-2.5 rounded-lg bg-violet-600 text-white text-[12.5px] font-medium hover:bg-violet-500 transition-colors">
            Exporter le rapport PDF →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Hero
─────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0a0a0f] text-white">
      {/* aurora */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="aurora-blob absolute -top-32 left-[10%] w-[36rem] h-[36rem] bg-violet-600/30 rounded-full blur-[120px]" />
        <div className="aurora-blob absolute top-20 right-[5%] w-[30rem] h-[30rem] bg-indigo-500/25 rounded-full blur-[120px]" style={{ animationDelay: "-6s" }} />
        <div className="aurora-blob absolute bottom-0 left-1/3 w-[28rem] h-[28rem] bg-fuchsia-500/15 rounded-full blur-[120px]" style={{ animationDelay: "-12s" }} />
      </div>
      <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute inset-0 noise opacity-[0.015] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* copy */}
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[13px] text-zinc-300 mb-7 backdrop-blur">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75" style={{ animation: "pulse-ring 2s ease-out infinite" }} />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
              </span>
              Extension VS Code · 100% local · EU AI Act ready
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-[3.25rem] leading-[1.05] md:text-[4rem] md:leading-[1.04] font-bold tracking-tight">
              L&apos;audit éthique<br />de l&apos;IA en{" "}
              <span className="text-gradient">30 secondes.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 text-lg text-zinc-400 max-w-xl leading-relaxed">
              Détectez les biais, mesurez la robustesse et vérifiez la conformité EU AI Act
              de vos modèles ML — directement dans VS Code, sans envoyer vos données nulle part.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
              <a href="#pricing" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-violet-50 transition-colors shadow-lg shadow-black/20">
                Installer gratuitement
                <Arrow className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#how" className="inline-flex items-center justify-center px-7 py-3.5 border border-white/15 text-white font-medium rounded-xl hover:bg-white/5 transition-colors">
                Voir la démo
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-zinc-500">
              {[
                ["30 s", "Temps d'audit"],
                ["0 octet", "Données envoyées"],
                ["9 articles", "EU AI Act"],
                ["12", "Vérifications"],
              ].map(([v, l]) => (
                <div key={l} className="flex items-baseline gap-2">
                  <span className="text-white font-semibold text-base">{v}</span>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* product mockup */}
        <Reveal delay={200} className="flex justify-center lg:justify-end">
          <div className="float-slow">
            <AuditMockup />
          </div>
        </Reveal>
      </div>

      {/* fade to white */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-linear-to-b from-transparent to-white" />
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Logos / trust marquee
─────────────────────────────────────────────────────────────────── */
function TrustBar() {
  const items = ["Fairlearn", "SHAP", "scikit-learn", "PyTorch", "TensorFlow", "ReportLab", "VS Code", "Jupyter"];
  return (
    <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
      <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-gray-400 mb-7">
        Construit sur les standards de l&apos;écosystème ML
      </p>
      <div className="relative [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max marquee-track gap-16">
          {[...items, ...items].map((it, i) => (
            <span key={i} className="text-lg font-semibold text-gray-300 whitespace-nowrap">{it}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Problem
─────────────────────────────────────────────────────────────────── */
function Problem() {
  const cards = [
    { stat: "50k – 200k€", label: "par audit cabinet-conseil", sub: "Inaccessible pour 85% des PME. Délai : 3 à 6 mois par audit." },
    { stat: "Données exposées", label: "avec les outils cloud", sub: "IBM OpenScale, SageMaker Clarify envoient vos données de test hors de l'entreprise — risque RGPD." },
    { stat: "Août 2026", label: "date limite AI Act", sub: "35 000+ entreprises doivent prouver leur conformité. Sanction : jusqu'à 30M€ ou 6% du CA mondial." },
  ];
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-violet-600 font-semibold text-[13px] uppercase tracking-[0.18em] mb-4">Le problème</p>
          <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-gray-900">
            L&apos;audit IA existant est cassé
          </h2>
          <p className="mt-5 text-lg text-gray-500">
            Trop cher, trop lent, ou illégal au regard du RGPD. Personne ne cible le développeur.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 100}>
              <div className="h-full rounded-2xl border border-red-100 bg-linear-to-b from-red-50/80 to-white p-8">
                <div className="text-[1.7rem] font-bold text-red-600 tracking-tight">{c.stat}</div>
                <div className="mt-1 font-semibold text-gray-900">{c.label}</div>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed">{c.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 rounded-2xl bg-gray-900 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 grid-dots opacity-30" />
            <p className="relative text-lg md:text-xl font-medium text-white max-w-3xl mx-auto leading-relaxed">
              L&apos;angle mort : personne ne cible <span className="text-violet-300">le développeur</span> —
              celui qui construit le modèle, a accès aux données, et peut le corriger à la source.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Features — bento grid
─────────────────────────────────────────────────────────────────── */
function Features() {
  return (
    <section id="features" className="py-28 px-6 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-violet-600 font-semibold text-[13px] uppercase tracking-[0.18em] mb-4">Fonctionnalités</p>
          <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-gray-900">
            Comme SonarQube — mais pour l&apos;éthique de vos modèles
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 auto-rows-[1fr]">
          {/* Big feature card */}
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="h-full rounded-3xl bg-[#0d0d12] text-white p-9 relative overflow-hidden border border-white/5">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-violet-600/30 blur-3xl rounded-full" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 text-violet-300 text-sm font-medium mb-4">
                  <Shield className="w-5 h-5" /> Cœur de l&apos;audit
                </div>
                <h3 className="text-2xl font-bold mb-3">Détection de biais multi-classe</h3>
                <p className="text-zinc-400 leading-relaxed max-w-md mb-7">
                  Demographic Parity, Equalized Odds, Disparate Impact via Fairlearn.
                  Support binaire et multi-classe avec accuracy disparity par groupe (MetricFrame).
                </p>
                <div className="grid grid-cols-3 gap-3 max-w-md">
                  {[["DPD", "0.008"], ["EOD", "0.462"], ["DI", "0.974"]].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                      <div className="text-[11px] text-zinc-500 font-mono">{k}</div>
                      <div className="text-lg font-semibold mt-0.5">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-2">
                  {["Fairlearn", "MetricFrame", "Multi-classe", "PyTorch", "TensorFlow"].map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-white/5 border border-white/10 text-zinc-300 text-xs font-medium rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {[
            { icon: "🔍", title: "Explicabilité SHAP", desc: "Feature importance par décision via TreeExplainer / KernelExplainer." },
            { icon: "🛡️", title: "Tests de robustesse", desc: "Bruit gaussien, valeurs manquantes, variation de scaling." },
            { icon: "💬", title: "Résumé en langage naturel", desc: "Verdict clair, sans jargon — lisible par votre DPO ou direction." },
            { icon: "🔧", title: "Suggestions de correction", desc: "Code Python copier-coller pour corriger chaque problème détecté." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="h-full rounded-3xl bg-white border border-gray-100 p-7 hover:border-violet-200 hover:shadow-[0_20px_50px_-20px_rgba(124,58,237,0.25)] transition-all duration-300">
                <div className="text-2xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}

          {/* PDF + Dashboard wide */}
          <Reveal className="md:col-span-2" delay={60}>
            <div className="h-full rounded-3xl bg-white border border-gray-100 p-7 flex items-center gap-7 hover:border-violet-200 transition-colors">
              <div className="text-2xl">📄</div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Rapport PDF & dashboard équipe</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Document pro exportable pour vos auditeurs. Historique de tous les fichiers audités dans la sidebar VS Code, avec score et tendance ↑↓.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-3xl bg-linear-to-br from-violet-600 to-violet-700 text-white p-7 flex flex-col justify-between">
              <div className="text-2xl">📋</div>
              <div>
                <div className="text-3xl font-bold">9 art.</div>
                <p className="text-sm text-violet-200 mt-1">EU AI Act · 12 vérifications automatiques</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   How it works
─────────────────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: "01", title: "Ouvrez votre fichier", desc: "EthicAI détecte automatiquement les modèles sklearn, PyTorch et TensorFlow dans vos fichiers .py et notebooks .ipynb." },
    { n: "02", title: "Lancez l'audit", desc: "Un subprocess Python s'exécute en local. Les résultats arrivent en streaming, module par module, en temps réel." },
    { n: "03", title: "Corrigez & exportez", desc: "Score 0-100, résumé en langage naturel, code correctif copier-coller. Exportez le rapport PDF pour votre direction." },
  ];
  return (
    <section id="how" className="py-28 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-[13px] uppercase tracking-[0.18em] mb-4">Comment ça marche</p>
          <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-gray-900">De 0 à audité en 30 secondes</h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative h-full rounded-2xl border border-gray-100 p-8 bg-linear-to-b from-gray-50/50 to-white">
                <div className="text-5xl font-bold text-violet-100 tracking-tight mb-4">{s.n}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-7 flex gap-5 items-start">
            <div className="grid place-items-center w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-emerald-900 mb-1">100% local — 0 octet envoyé à l&apos;extérieur</h4>
              <p className="text-sm text-emerald-800 leading-relaxed">
                Vos données d&apos;entraînement et de test ne quittent jamais votre machine. Pas de cloud, pas d&apos;API key, pas de RGPD à gérer.
                Tout s&apos;exécute dans un subprocess Python local — c&apos;est ce qui rend EthicAI utilisable là où les outils cloud sont interdits.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   EU AI Act
─────────────────────────────────────────────────────────────────── */
function AIAct() {
  const articles = [
    { art: "Art. 9", name: "Risk Management", checks: 1 },
    { art: "Art. 10", name: "Non-Discrimination & Data Governance", checks: 2 },
    { art: "Art. 11", name: "Technical Documentation", checks: 1 },
    { art: "Art. 12", name: "Record-Keeping & Logging", checks: 1 },
    { art: "Art. 13", name: "Transparency & User Communication", checks: 2 },
    { art: "Art. 14", name: "Human Oversight", checks: 1 },
    { art: "Art. 15", name: "Robustness & Accuracy", checks: 2 },
    { art: "Art. 17", name: "Quality Management", checks: 1 },
    { art: "Art. 72", name: "Fundamental Rights Assessment", checks: 1 },
  ];
  return (
    <section id="aiact" className="py-28 px-6 bg-[#0a0a0f] text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="aurora-blob absolute top-0 right-1/4 w-[28rem] h-[28rem] bg-violet-600/20 rounded-full blur-[120px]" />

      <div className="relative max-w-5xl mx-auto">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-violet-400 font-semibold text-[13px] uppercase tracking-[0.18em] mb-4">EU AI Act</p>
          <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight">9 articles · 12 vérifications</h2>
          <p className="mt-5 text-zinc-400 leading-relaxed">
            Chaque résultat d&apos;audit est mappé aux obligations du Règlement Européen sur l&apos;IA (UE 2024/1689).
            Sanctions en cas de non-conformité : jusqu&apos;à <span className="text-white font-semibold">30 millions d&apos;euros</span>.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-3.5 mb-10">
          {articles.map((a, i) => (
            <Reveal key={a.art} delay={(i % 3) * 70}>
              <div className="h-full flex gap-3.5 items-start rounded-xl bg-white/[0.03] border border-white/10 p-5 hover:bg-white/[0.06] hover:border-white/20 transition-all">
                <span className="grid place-items-center w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-400 shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <div>
                  <div className="text-[11px] font-mono text-violet-400 mb-0.5">{a.art}</div>
                  <div className="text-sm font-medium leading-snug">{a.name}</div>
                  <div className="text-[11px] text-zinc-500 mt-1.5">{a.checks} vérification{a.checks > 1 ? "s" : ""}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-2xl bg-linear-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/30 p-8 text-center">
            <p className="text-zinc-400 text-sm mb-1.5">Date limite de conformité — systèmes à haut risque</p>
            <p className="text-4xl font-bold tracking-tight">Août 2026</p>
            <p className="text-zinc-500 text-sm mt-2">Crédit · Recrutement · Santé · Sécurité publique</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Pricing
─────────────────────────────────────────────────────────────────── */
function Pricing() {
  const [annual, setAnnual] = useState(false);
  const tiers = [
    {
      name: "Gratuit", price: "0€", period: "pour toujours",
      desc: "Pour les développeurs individuels",
      cta: "Installer maintenant", style: "border border-gray-200 text-gray-900 hover:border-violet-300 hover:bg-violet-50",
      highlight: false,
      features: ["Extension VS Code complète", "Audit illimité en local", "Biais, SHAP, robustesse", "Rapport JSON exportable", "Score éthique 0–100", "Multi-classe + PyTorch / TF"],
      missing: ["Rapport PDF pro", "Suggestions de correction", "Dashboard équipe"],
    },
    {
      name: "Pro", price: annual ? "290€" : "29€", period: annual ? "/ an / dev" : "/ mois / dev",
      desc: "Pour les équipes data qui livrent en prod",
      cta: "Démarrer Pro", style: "bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-600/30",
      highlight: true, badge: "Le plus populaire",
      features: ["Tout du plan Gratuit", "Rapport PDF professionnel", "Suggestions de correction", "Historique des audits", "Dashboard équipe VS Code", "Export certification AI Act", "Support prioritaire"],
      missing: ["API REST", "CI/CD", "SLA dédié"],
    },
    {
      name: "Enterprise", price: annual ? "2 990€" : "299€", period: annual ? "/ an / org" : "/ mois / org",
      desc: "Pour la gouvernance à l'échelle",
      cta: "Contacter l'équipe", style: "border border-gray-200 text-gray-900 hover:border-gray-900 hover:bg-gray-900 hover:text-white",
      highlight: false,
      features: ["Tout du plan Pro", "Intégration CI/CD", "API REST", "Dashboard web org", "Déploiement on-premise", "SLA dédié + support", "Onboarding personnalisé"],
      missing: [],
    },
  ];

  return (
    <section id="pricing" className="py-28 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12">
          <p className="text-violet-600 font-semibold text-[13px] uppercase tracking-[0.18em] mb-4">Tarifs</p>
          <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-gray-900">Simple et transparent</h2>
          <p className="mt-5 text-lg text-gray-500">Commencez gratuitement. Passez Pro quand vous avez besoin des rapports.</p>
        </Reveal>

        <Reveal className="flex justify-center mb-14">
          <div className="inline-flex items-center bg-white border border-gray-200 rounded-xl p-1.5 shadow-sm">
            <button onClick={() => setAnnual(false)} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${!annual ? "bg-violet-600 text-white shadow" : "text-gray-600 hover:text-gray-900"}`}>Mensuel</button>
            <button onClick={() => setAnnual(true)} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${annual ? "bg-violet-600 text-white shadow" : "text-gray-600 hover:text-gray-900"}`}>
              Annuel <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] rounded-full">-17%</span>
            </button>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <div className={`relative rounded-3xl p-8 flex flex-col bg-white transition-transform duration-300 ${t.highlight ? "border-2 border-violet-600 shadow-2xl shadow-violet-200/60 md:-translate-y-3" : "border border-gray-200"}`}>
                {t.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet-600 text-white text-[11px] font-semibold rounded-full shadow-lg shadow-violet-600/30">{t.badge}</div>
                )}
                <div className="mb-6">
                  <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-[0.15em] mb-3">{t.name}</div>
                  <div className="flex items-end gap-1.5">
                    <span className="text-[2.75rem] leading-none font-bold text-gray-900 tracking-tight">{t.price}</span>
                    <span className="text-gray-400 text-sm mb-1.5">{t.period}</span>
                  </div>
                  <p className="mt-3 text-sm text-gray-500">{t.desc}</p>
                </div>

                <a href={t.name === "Enterprise" ? "mailto:hichamgarrad403@gmail.com" : "#"} className={`block text-center py-3 rounded-xl font-semibold text-sm mb-8 transition-colors duration-300 ${t.style}`}>{t.cta}</a>

                <ul className="space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-gray-700">
                      <span className="text-violet-600 mt-0.5 shrink-0"><Check className="w-4 h-4" /></span>{f}
                    </li>
                  ))}
                  {t.missing.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-gray-300">
                      <span className="mt-0.5 shrink-0"><Cross className="w-4 h-4" /></span>{f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-10">
          <p className="text-sm text-gray-400">Toutes les données restent sur votre machine. Aucune carte bancaire requise pour le plan Gratuit.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Comparison
─────────────────────────────────────────────────────────────────── */
function Comparison() {
  const rows = [
    ["Prix", "Freemium", "50k€+/an", "50–200k€/audit", "Gratuit"],
    ["Vitesse", "30 secondes", "Jours", "Mois", "Immédiat"],
    ["Données locales", "y", "n", "y", "n"],
    ["Intégration IDE", "y", "n", "n", "n"],
    ["Code correctif", "y", "n", "Partiel", "Générique"],
    ["EU AI Act", "9 articles", "Partiel", "y", "n"],
    ["Utilisable PME", "y", "n", "n", "Partiel"],
  ];
  const headers = ["", "EthicAI", "IBM OpenScale", "Consultants", "ChatGPT"];
  const cell = (v: string) =>
    v === "y" ? <span className="text-emerald-500"><Check className="w-4 h-4 inline" /></span>
    : v === "n" ? <span className="text-gray-300"><Cross className="w-4 h-4 inline" /></span>
    : v;

  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-violet-600 font-semibold text-[13px] uppercase tracking-[0.18em] mb-4">Comparatif</p>
          <h2 className="text-4xl md:text-[2.75rem] font-bold tracking-tight text-gray-900">EthicAI vs les alternatives</h2>
        </Reveal>

        <Reveal>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  {headers.map((h, i) => (
                    <th key={h} className={`px-5 py-4 text-left font-semibold whitespace-nowrap ${i === 1 ? "bg-violet-600 text-white" : "bg-gray-50 text-gray-700"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, ri) => (
                  <tr key={ri} className="border-t border-gray-100">
                    {row.map((c, ci) => (
                      <td key={ci} className={`px-5 py-3.5 ${ci === 0 ? "font-medium text-gray-700" : ci === 1 ? "font-semibold text-gray-900 bg-violet-50/40" : "text-gray-500"}`}>{cell(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   CTA
─────────────────────────────────────────────────────────────────── */
function CTA() {
  return (
    <section className="px-6 py-20">
      <Reveal className="max-w-6xl mx-auto">
        <div className="relative rounded-[2rem] bg-[#0a0a0f] text-white px-8 py-20 text-center overflow-hidden">
          <div className="aurora-blob absolute -top-20 left-1/4 w-[28rem] h-[28rem] bg-violet-600/30 rounded-full blur-[110px]" />
          <div className="aurora-blob absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-500/25 rounded-full blur-[110px]" style={{ animationDelay: "-8s" }} />
          <div className="absolute inset-0 grid-lines opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">Votre modèle est-il prêt pour l&apos;AI Act ?</h2>
            <p className="text-zinc-400 text-lg mb-10">Auditez-le en 30 secondes. Gratuitement. Sans envoyer vos données nulle part.</p>
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
              <a href="#pricing" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-violet-50 transition-colors">
                Installer — Gratuit <Arrow className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="mailto:hichamgarrad403@gmail.com" className="inline-flex items-center justify-center px-7 py-3.5 border border-white/15 text-white font-medium rounded-xl hover:bg-white/5 transition-colors">
                Contacter l&apos;équipe
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Footer
─────────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-14 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-violet-600 grid place-items-center text-white"><Shield className="w-5 h-5" /></div>
              <span className="font-semibold text-lg text-gray-900">EthicAI</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">L&apos;audit éthique de l&apos;IA pour tout développeur. Depuis VS Code, en 30 secondes, 100% local.</p>
          </div>
          <div className="grid grid-cols-2 gap-12 text-sm">
            <div>
              <div className="font-semibold text-gray-900 mb-4">Produit</div>
              <ul className="space-y-2.5 text-gray-500">
                <li><a href="#features" className="hover:text-violet-600 transition-colors">Fonctionnalités</a></li>
                <li><a href="#pricing" className="hover:text-violet-600 transition-colors">Tarifs</a></li>
                <li><a href="#aiact" className="hover:text-violet-600 transition-colors">EU AI Act</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-4">Contact</div>
              <ul className="space-y-2.5 text-gray-500">
                <li><a href="mailto:hichamgarrad403@gmail.com" className="hover:text-violet-600 transition-colors">hichamgarrad403@gmail.com</a></li>
                <li>Université Côte d&apos;Azur</li>
                <li>Nice, France</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between gap-3 text-xs text-gray-400">
          <p>© 2026 EthicAI. Tous droits réservés. Licence propriétaire.</p>
          <p>Fairlearn · SHAP · TypeScript · Python · ReportLab</p>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Page
─────────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <Features />
        <HowItWorks />
        <AIAct />
        <Pricing />
        <Comparison />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
