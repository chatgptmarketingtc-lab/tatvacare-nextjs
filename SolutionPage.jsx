import HeroSection from './HeroSection';
import LogoCarousel from './LogoCarousel';
import UseCaseSection from './UseCaseSection';
import StatsBar from './StatsBar';
import CTASection from './CTASection';

export default function SolutionPage({ tag, title, subtitle, gradient, heroVisual, problem, solutions = [], stats, ctaTitle, ctaSubtitle }) {
  return (
    <>
      <HeroSection tag={tag} title={title} subtitle={subtitle} gradient={gradient}
        buttons={[{ text: 'Schedule a Demo →' }, { text: 'View Case Studies' }]}
        visual={heroVisual} />
      <LogoCarousel />

      {problem && (
        <section className="py-16 lg:py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 ghost-border mb-6">
                  <span className="text-xs font-bold tracking-widest text-red-500 uppercase">The Challenge</span>
                </div>
                <h2 className="text-3xl font-extrabold text-on-surface tracking-tight mb-4">{problem.title}</h2>
                <p className="text-on-surface-variant leading-relaxed text-lg">{problem.body}</p>
              </div>
              <div className="space-y-4">
                {problem.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 bg-surface-container-lowest rounded-2xl p-4 ghost-border">
                    <span className="text-lg shrink-0">⚠️</span>
                    <span className="text-sm text-on-surface-variant">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {solutions.map((s, i) => (
        <UseCaseSection key={i} reverse={i % 2 === 1} {...s} />
      ))}

      {stats && <StatsBar stats={stats} />}
      <CTASection title={ctaTitle} subtitle={ctaSubtitle} />
    </>
  );
}
