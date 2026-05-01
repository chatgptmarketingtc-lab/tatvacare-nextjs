'use client';

export function HomepageHeroVisual() {
  return (
    <div className="relative">
      <div className="glass-panel ghost-border rounded-3xl overflow-hidden p-1">
        <div className="bg-surface-container-lowest rounded-[calc(1.5rem-2px)] p-8">
          <div className="flex gap-1.5 mb-6">
            <span className="w-3 h-3 rounded-full bg-red-400/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
            <span className="w-3 h-3 rounded-full bg-green-400/60" />
            <span className="ml-3 text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Zyvelor AI — Active</span>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-5 mb-4 border-l-4 border-primary">
            <div className="text-[10px] font-extrabold text-primary uppercase tracking-widest mb-3">AI-Powered Prescription</div>
            <div className="space-y-2">
              <div className="h-2.5 bg-primary/10 rounded-full w-full" />
              <div className="h-2.5 bg-primary/10 rounded-full w-4/5" />
              <div className="h-2.5 bg-primary/10 rounded-full w-11/12" />
              <div className="h-2.5 bg-primary/10 rounded-full w-2/3" />
            </div>
          </div>
          <div className="inline-flex items-center gap-2 bg-primary text-on-primary text-xs font-bold px-4 py-2 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed glow-pip" />
            ⚡ Zyvelor AI — Voice-to-Prescription Active
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[{ n: '4', l: 'AI Rx Modes' }, { n: '12s', l: 'Avg Rx Time' }, { n: '20+', l: 'Specialties' }].map((m, i) => (
              <div key={i} className="bg-surface-container-low rounded-xl p-3 text-center">
                <div className="text-xl font-extrabold text-primary">{m.n}</div>
                <div className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wide mt-0.5">{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -right-4 top-8 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2 anim-float1 shadow-lg z-20">
        <span className="text-lg">🎤</span>
        <span className="text-sm font-bold text-primary">VoiceRx Active</span>
      </div>
      <div className="absolute -left-4 bottom-12 glass-panel ghost-border px-4 py-2.5 rounded-2xl flex items-center gap-2 anim-float2 shadow-lg z-20">
        <span className="text-lg">🧠</span>
        <span className="text-sm font-bold text-primary">20+ AI Agents</span>
      </div>
    </div>
  );
}

export function ProductHeroVisual({ icon, name, desc, pills = [], iconBg }) {
  return (
    <div className="relative">
      <div className="glass-panel ghost-border rounded-3xl p-1">
        <div className="bg-surface-container-lowest rounded-[calc(1.5rem-2px)] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl text-white shrink-0"
              style={{ background: iconBg || 'linear-gradient(135deg, #79439e, #6c3791)' }}>
              {icon}
            </div>
            <div>
              <div className="text-base font-extrabold text-on-surface">{name}</div>
              <div className="text-xs font-bold text-on-surface-variant">{desc}</div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-5 min-h-[200px]">
            <div className="space-y-3">
              <div className="flex gap-2">
                <div className="h-3 rounded-full bg-primary/20 flex-[2]" />
                <div className="h-3 rounded-full bg-outline-variant/20 flex-1" />
              </div>
              <div className="flex gap-2">
                <div className="h-3 rounded-full bg-outline-variant/20 flex-1" />
                <div className="h-3 rounded-full bg-primary/15 flex-[2]" />
              </div>
              <div className="flex gap-2">
                <div className="h-3 rounded-full bg-primary/10 flex-1" />
                <div className="h-3 rounded-full bg-outline-variant/20 flex-[2]" />
                <div className="h-3 rounded-full bg-outline-variant/20 flex-1" />
              </div>
            </div>
            {pills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {pills.map((p, i) => (
                  <span key={i} className="text-[10px] font-bold bg-surface-container-lowest text-primary px-3 py-1 rounded-full ghost-border">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
