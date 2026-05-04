import Link from 'next/link';
import { CTASection } from '@/components/sections';

export const metadata = { title: 'Zyvelor AI — Healthcare AI Centre of Excellence | TatvaCare' };

/* ─── Inline UI Mockups ─── */

function VoiceRxMockup() {
  return (
    <div className="bg-white rounded-2xl ghost-border overflow-hidden shadow-lg">
      <div className="bg-surface-container-low px-5 py-3 flex items-center justify-between border-b border-outline-variant/15">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">VoiceRx · Live Session</span>
        <span className="flex items-center gap-1.5 text-[10px] font-bold text-green-600">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />Recording
        </span>
      </div>
      <div className="p-5">
        {/* Waveform */}
        <div className="flex items-center gap-0.5 h-8 mb-5">
          {[3,6,9,5,12,8,14,7,10,5,13,9,6,11,4,8,14,6,9,5,12,7,10,4,8].map((h, i) => (
            <div key={i} className="flex-1 rounded-full bg-primary/30" style={{ height: `${h * 2}px`, opacity: 0.4 + (i % 3) * 0.2 }} />
          ))}
        </div>
        {/* Transcript */}
        <div className="bg-surface-container-low rounded-xl p-4 mb-4 text-[12px] text-on-surface-variant leading-relaxed font-mono">
          "...Tab 500mg, once daily after food. Metformin 1g, twice daily. Follow up in two weeks."
        </div>
        {/* Generated Rx */}
        <div className="border border-primary/20 rounded-xl p-4">
          <div className="text-[9px] font-extrabold text-primary uppercase tracking-widest mb-3">Generated Prescription</div>
          <div className="space-y-2">
            {[
              { drug: 'Tab Telmisartan', dose: '500 mg', freq: 'Once daily', note: 'After food' },
              { drug: 'Tab Metformin', dose: '1000 mg', freq: 'Twice daily', note: 'With meals' },
            ].map((rx, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 text-[11px]">
                <span className="font-bold text-on-surface col-span-1">{rx.drug}</span>
                <span className="text-primary font-bold">{rx.dose}</span>
                <span className="text-on-surface-variant">{rx.freq}</span>
                <span className="text-on-surface-variant">{rx.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AmbientRxMockup() {
  return (
    <div className="bg-white rounded-2xl ghost-border overflow-hidden shadow-lg">
      <div className="bg-surface-container-low px-5 py-3 flex items-center justify-between border-b border-outline-variant/15">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">AmbientRx · Consultation</span>
        <span className="text-[10px] font-bold text-primary">12:34 elapsed</span>
      </div>
      <div className="p-5 grid grid-cols-2 gap-4">
        {/* Transcript */}
        <div>
          <div className="text-[9px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-2">Live Transcript</div>
          <div className="space-y-2">
            {[
              { speaker: 'Dr', text: 'How long have you had this pain?' },
              { speaker: 'Pt', text: 'About three days now, mostly at night.' },
              { speaker: 'Dr', text: 'Any fever or chills?' },
              { speaker: 'Pt', text: 'Mild fever yesterday, 99.5°F.' },
              { speaker: 'Dr', text: 'Let me examine your abdomen...' },
            ].map((line, i) => (
              <div key={i} className="flex gap-2 text-[11px]">
                <span className={`font-extrabold shrink-0 ${line.speaker === 'Dr' ? 'text-primary' : 'text-on-surface-variant'}`}>{line.speaker}</span>
                <span className="text-on-surface-variant leading-snug">{line.text}</span>
              </div>
            ))}
          </div>
        </div>
        {/* SOAP note */}
        <div>
          <div className="text-[9px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-2">SOAP Note · Auto-filling</div>
          <div className="space-y-2.5">
            {[
              { label: 'S', text: 'Abdominal pain × 3 days, nocturnal, mild fever (99.5°F)' },
              { label: 'O', text: 'Abdomen: soft, mild RUQ tenderness' },
              { label: 'A', text: 'R/O cholecystitis, peptic ulcer...' },
              { label: 'P', text: 'USG abdomen, PPI, review in 5 days' },
            ].map((s, i) => (
              <div key={i} className="flex gap-2 text-[11px]">
                <span className="w-4 h-4 rounded bg-primary/10 text-primary font-extrabold flex items-center justify-center text-[9px] shrink-0 mt-0.5">{s.label}</span>
                <span className="text-on-surface-variant leading-snug">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DDxMockup() {
  const ddx = [
    { name: 'Type 2 Diabetes Mellitus', icd: 'E11', score: 91, color: 'bg-primary' },
    { name: 'Impaired Glucose Tolerance', icd: 'R73', score: 74, color: 'bg-primary/60' },
    { name: 'Diabetes Insipidus', icd: 'E23.2', score: 18, color: 'bg-outline-variant/40' },
  ];
  return (
    <div className="bg-white rounded-2xl ghost-border overflow-hidden shadow-lg">
      <div className="bg-surface-container-low px-5 py-3 border-b border-outline-variant/15">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">DDx · Differential Diagnosis</span>
      </div>
      <div className="p-5">
        {/* Symptoms */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {['Polyuria', 'Polydipsia', 'Fatigue', 'Blurred vision', 'FBG 186 mg/dL', 'HbA1c 8.2%'].map(s => (
            <span key={s} className="text-[10px] font-bold bg-primary/8 text-primary px-2 py-0.5 rounded-full">{s}</span>
          ))}
        </div>
        {/* Differentials */}
        <div className="space-y-3">
          {ddx.map((d, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold text-on-surface-variant bg-surface-container-low px-1.5 py-0.5 rounded font-mono">{d.icd}</span>
                  <span className="text-[12px] font-bold text-on-surface">{d.name}</span>
                </div>
                <span className="text-[11px] font-black text-primary">{d.score}%</span>
              </div>
              <div className="h-1.5 bg-surface-container-low rounded-full overflow-hidden">
                <div className={`h-full ${d.color} rounded-full`} style={{ width: `${d.score}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-outline-variant/15 text-[10px] text-on-surface-variant">
          Suggested: HbA1c confirmation · Fasting lipids · eGFR · Ophthalmology referral
        </div>
      </div>
    </div>
  );
}

function DocExtractMockup() {
  return (
    <div className="bg-white rounded-2xl ghost-border overflow-hidden shadow-lg">
      <div className="bg-surface-container-low px-5 py-3 border-b border-outline-variant/15">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">DocExtract · Lab Report</span>
      </div>
      <div className="p-5 grid grid-cols-2 gap-4">
        {/* Document preview */}
        <div className="bg-surface-container-low rounded-xl p-3">
          <div className="text-[9px] font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Input Document</div>
          <div className="space-y-1.5">
            {['Patient: R. Sharma · M · 54y', 'Ref: Dr. A. Kumar', '─────────────────', 'HbA1c: 8.2%  H', 'FBG: 186 mg/dL  H', 'Creatinine: 1.1 mg/dL', 'eGFR: 72 mL/min', '─────────────────', 'Lipid Profile:', 'LDL: 142 mg/dL  H', 'HDL: 38 mg/dL  L', 'TG: 198 mg/dL  H'].map((line, i) => (
              <div key={i} className={`text-[10px] font-mono leading-tight ${line.includes('H') || line.includes('L') ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>{line}</div>
            ))}
          </div>
        </div>
        {/* Extracted structured data */}
        <div>
          <div className="text-[9px] font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Structured Output</div>
          <div className="space-y-2">
            {[
              { field: 'HbA1c', value: '8.2%', flag: 'HIGH', ref: '<5.7%' },
              { field: 'FBG', value: '186', flag: 'HIGH', ref: '70–100' },
              { field: 'LDL', value: '142', flag: 'HIGH', ref: '<100' },
              { field: 'HDL', value: '38', flag: 'LOW', ref: '>40' },
              { field: 'eGFR', value: '72', flag: 'NORMAL', ref: '>60' },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-on-surface w-16">{row.field}</span>
                <span className="font-mono font-bold text-on-surface">{row.value}</span>
                <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                  row.flag === 'HIGH' ? 'bg-red-50 text-red-600' :
                  row.flag === 'LOW' ? 'bg-amber-50 text-amber-600' :
                  'bg-green-50 text-green-600'}`}>{row.flag}</span>
                <span className="text-on-surface-variant font-mono">{row.ref}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DrugCheckMockup() {
  return (
    <div className="bg-white rounded-2xl ghost-border overflow-hidden shadow-lg">
      <div className="bg-surface-container-low px-5 py-3 border-b border-outline-variant/15">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">DrugCheck · Interaction Analysis</span>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-2 mb-5">
          {['Warfarin 5mg', 'Aspirin 75mg', 'Metformin 1g', 'Amlodipine 5mg', 'Atorvastatin 20mg'].map((d, i) => (
            <span key={i} className="text-[11px] font-bold bg-surface-container-low text-on-surface px-3 py-1 rounded-full ghost-border">{d}</span>
          ))}
        </div>
        <div className="space-y-3">
          <div className="border border-red-200 bg-red-50/50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[9px] font-extrabold bg-red-500 text-white px-2 py-0.5 rounded-full">MAJOR</span>
              <span className="text-[12px] font-bold text-on-surface">Warfarin + Aspirin</span>
            </div>
            <p className="text-[11px] text-on-surface-variant leading-snug">Concurrent use significantly increases bleeding risk. Monitor INR closely. Consider GI prophylaxis.</p>
          </div>
          <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[9px] font-extrabold bg-amber-500 text-white px-2 py-0.5 rounded-full">MODERATE</span>
              <span className="text-[12px] font-bold text-on-surface">Atorvastatin + Amlodipine</span>
            </div>
            <p className="text-[11px] text-on-surface-variant leading-snug">Amlodipine may increase atorvastatin exposure. Keep statin dose ≤20mg.</p>
          </div>
          <div className="border border-green-200 bg-green-50/50 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-extrabold bg-green-500 text-white px-2 py-0.5 rounded-full">CLEAR</span>
              <span className="text-[12px] font-bold text-on-surface">3 other combinations — no interactions</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Hero Layered Visual ─── */
function HeroVisual() {
  return (
    <div className="relative w-full max-w-3xl mx-auto" style={{ height: '420px' }}>
      {/* Back panel — Agent grid */}
      <div className="absolute inset-x-12 top-0 bg-white rounded-2xl ghost-border shadow-xl overflow-hidden"
        style={{ transform: 'perspective(1000px) rotateX(6deg) rotateY(-3deg)', transformOrigin: 'top center' }}>
        <div className="bg-surface-container-low px-5 py-3 border-b border-outline-variant/15 flex items-center justify-between">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Zyvelor AI · Agent Hub</span>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary glow-pip" />20+ Active
          </span>
        </div>
        <div className="grid grid-cols-4 gap-px bg-outline-variant/10 p-px">
          {[
            { name: 'VoiceRx', desc: 'Speech-to-Rx', status: 'live' },
            { name: 'SnapRx', desc: 'Photo-to-Rx', status: 'live' },
            { name: 'AmbientRx', desc: 'Ambient capture', status: 'live' },
            { name: 'DDx', desc: 'Differential Dx', status: 'live' },
            { name: 'DocExtract', desc: 'OCR pipeline', status: 'live' },
            { name: 'DrugCheck', desc: 'Interactions', status: 'live' },
            { name: 'LabAnalyzer', desc: 'Lab interpretation', status: 'beta' },
            { name: 'RiskScore', desc: 'Stratification', status: 'beta' },
          ].map((a, i) => (
            <div key={i} className="bg-white px-4 py-3">
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`w-1.5 h-1.5 rounded-full ${a.status === 'live' ? 'bg-green-500' : 'bg-amber-400'}`} />
                <span className="text-[10px] font-extrabold text-on-surface">{a.name}</span>
              </div>
              <div className="text-[9px] text-on-surface-variant">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Middle panel — VoiceRx live */}
      <div className="absolute left-0 top-28 w-64 bg-white rounded-2xl ghost-border shadow-2xl overflow-hidden anim-float1">
        <div className="bg-primary px-4 py-2.5 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">VoiceRx · Recording</span>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-0.5 h-6 mb-3">
            {[4,7,10,5,13,8,11,6,9,4,12,7,10,5,8].map((h, i) => (
              <div key={i} className="flex-1 rounded-full bg-primary/40" style={{ height: `${h * 1.5}px` }} />
            ))}
          </div>
          <div className="text-[10px] text-on-surface-variant font-mono leading-relaxed">"Tab 500mg, once daily after food..."</div>
          <div className="mt-2 text-[9px] font-bold text-primary">✓ Rx generated — 2 drugs</div>
        </div>
      </div>

      {/* Right panel — DDx result */}
      <div className="absolute right-0 top-20 w-56 bg-white rounded-2xl ghost-border shadow-2xl overflow-hidden anim-float2">
        <div className="bg-surface-container-low px-4 py-2.5 border-b border-outline-variant/15">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">DDx · Top Result</span>
        </div>
        <div className="p-4 space-y-2">
          {[{ name: 'T2 Diabetes', score: 91 }, { name: 'IGT', score: 74 }, { name: 'Stress hyperglycemia', score: 32 }].map((d, i) => (
            <div key={i}>
              <div className="flex justify-between text-[10px] mb-0.5">
                <span className="font-bold text-on-surface">{d.name}</span>
                <span className="font-black text-primary">{d.score}%</span>
              </div>
              <div className="h-1 bg-surface-container-low rounded-full">
                <div className="h-full bg-primary/60 rounded-full" style={{ width: `${d.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom chip */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-full ghost-border px-5 py-2 shadow-lg flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-[11px] font-bold text-on-surface">12s avg processing · 99%+ accuracy</span>
      </div>
    </div>
  );
}

/* ─── Feature Row ─── */
function FeatureRow({ reverse = false, icon, label, title, desc, bullets, mockup }) {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-start ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div className="pt-2">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-lg">{icon}</span>
          <span className="text-[11px] font-extrabold text-on-surface-variant uppercase tracking-widest">{label}</span>
        </div>
        <h3 className="text-2xl lg:text-3xl font-extrabold text-on-surface tracking-tight leading-tight mb-5">{title}</h3>
        <p className="text-on-surface-variant leading-relaxed mb-6">{desc}</p>
        <ul className="space-y-2.5">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:pt-0">{mockup}</div>
    </div>
  );
}

/* ─── Page ─── */
export default function ZyvelorPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-surface ethereal-grid relative pt-36 pb-20 px-8 overflow-hidden">
        <div className="absolute -top-20 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 ghost-border mb-8">
              <span className="w-2 h-2 rounded-full bg-primary glow-pip" />
              <span className="text-xs font-bold tracking-widest text-primary uppercase">AI Centre of Excellence</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-on-surface tracking-tight leading-[1.06] mb-6">
              Healthcare-native AI,<br />
              <span className="gradient-text">in production.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed mb-10">
              Zyvelor is TatvaCare's AI Centre of Excellence — 20+ purpose-built agents trained on real clinical data from real Indian healthcare workflows.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/demo"
                className="no-underline px-8 py-3.5 bg-primary text-on-primary rounded-full font-bold text-sm hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20">
                See Zyvelor in Action
              </Link>
              <Link href="#agents"
                className="no-underline px-8 py-3.5 ghost-border bg-white text-on-surface rounded-full font-bold text-sm hover:bg-surface-container-low transition-colors">
                Explore All Agents ↓
              </Link>
            </div>
          </div>

          {/* Hero visual */}
          <HeroVisual />
        </div>
      </section>

      {/* Thin stats bar */}
      <div className="border-y border-outline-variant/15 bg-white">
        <div className="max-w-7xl mx-auto px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { value: '20+', label: 'AI Agents' },
            { value: '99%+', label: 'OCR Accuracy' },
            { value: '12s', label: 'Avg Processing Time' },
            { value: '5M+', label: 'Documents Processed' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl font-black text-primary mb-0.5">{s.value}</div>
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature sections */}
      <section id="agents" className="py-20 lg:py-32 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8 space-y-28">

          <FeatureRow
            icon="🎤"
            label="VoiceRx"
            title="A prescription in 12 seconds, hands-free."
            desc="Doctors speak in Hindi, English, or any regional language. VoiceRx transcribes, identifies drugs and dosages, validates against the patient's record, and outputs a structured Rx — all before the patient finishes putting on their shoes."
            bullets={[
              'Multi-language recognition — Hindi, English, Gujarati, Tamil, and more',
              'Real-time drug name disambiguation and dose validation',
              'Automatic drug-allergy and interaction check before finalising',
              'Structured output directly into TatvaPractice EMR',
            ]}
            mockup={<VoiceRxMockup />}
          />

          <FeatureRow
            reverse
            icon="🎙️"
            label="AmbientRx"
            title="The consultation documents itself."
            desc="AmbientRx listens passively during the consultation and generates a complete SOAP note and prescription draft by the time the doctor is ready to review. No typing. No dictation. Just care."
            bullets={[
              'Passive ambient capture — no manual start/stop required',
              'Real-time speaker diarisation (Doctor vs. Patient)',
              'Auto-generated SOAP notes with clinical entity extraction',
              'Editable draft before finalising — always physician-reviewed',
            ]}
            mockup={<AmbientRxMockup />}
          />

          <FeatureRow
            icon="🧬"
            label="DDx"
            title="Differential diagnosis, ranked by confidence."
            desc="Input symptoms, vitals, and lab values. DDx surfaces the most likely diagnoses ranked by probability, mapped to ICD-10, with suggested investigations — built on clinical decision logic trained on Indian disease prevalence data."
            bullets={[
              'Probability-ranked differential list with ICD-10 mapping',
              'Trained on Indian disease prevalence and clinical patterns',
              'Suggested investigations and next-step guidance per diagnosis',
              'Transparent reasoning — not a black box',
            ]}
            mockup={<DDxMockup />}
          />

          <FeatureRow
            reverse
            icon="📄"
            label="DocExtract"
            title="Healthcare-grade OCR, available as an API."
            desc="Extract structured data from prescriptions, lab reports, discharge summaries, and insurance documents. Pre-trained on millions of Indian healthcare documents. 99%+ field-level accuracy. Available as a REST API."
            bullets={[
              'Prescription extraction: drug, dose, frequency, duration, prescriber',
              'Lab report parsing with reference range flagging and delta detection',
              'Insurance document processing for pre-auth and claims',
              'Pay-per-call or enterprise subscription — no infra required',
            ]}
            mockup={<DocExtractMockup />}
          />

          <FeatureRow
            icon="💊"
            label="DrugCheck"
            title="Every interaction caught, before it reaches the patient."
            desc="DrugCheck analyses every prescription against the patient's current medication list and flags interactions by severity — major, moderate, or minor — with clinical context and recommended action."
            bullets={[
              'Real-time analysis against full patient medication history',
              'Three-tier severity classification with evidence citations',
              'Integrates natively into the TatvaPractice prescription flow',
              'Available as standalone API for third-party EMRs',
            ]}
            mockup={<DrugCheckMockup />}
          />

        </div>
      </section>

      {/* The AI Flywheel */}
      <section className="py-20 bg-[#1a0a2e]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 mb-6">
              <span className="text-[10px] font-bold tracking-widest text-white/60 uppercase">How It Works</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4">The AI Flywheel</h2>
            <p className="text-white/60 max-w-xl mx-auto">Every interaction makes every product smarter. Data flows from clinical encounters through Zyvelor, generating insights that improve care across the entire ecosystem.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Capture', desc: 'Clinical data flows in from TatvaPractice encounters, GoodFlip health tracking, and Evalus research programs.' },
              { num: '02', title: 'Process', desc: 'Zyvelor agents extract, structure, and analyse clinical entities. NLP, computer vision, and predictive models work in concert.' },
              { num: '03', title: 'Improve', desc: 'Insights feed back into products as smarter suggestions, earlier alerts, and more accurate predictions. The flywheel compounds.' },
            ].map((step, i) => (
              <div key={i} className="rounded-3xl p-8 border border-white/10 bg-white/5">
                <div className="text-4xl font-black text-white/10 mb-4">{step.num}</div>
                <h4 className="text-lg font-extrabold text-white mb-3">{step.title}</h4>
                <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Explore Zyvelor AI Services"
        subtitle="Whether you need standalone AI APIs or a full implementation partner, Zyvelor has you covered."
        primaryBtn="Request a Demo"
        primaryBtnHref="/demo"
        secondaryBtn="Learn about TatvaCare"
        secondaryBtnHref="/about"
      />
    </>
  );
}
