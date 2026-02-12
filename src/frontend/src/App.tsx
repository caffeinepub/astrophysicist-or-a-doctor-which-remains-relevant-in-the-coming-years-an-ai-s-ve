import { Heart } from 'lucide-react';

export default function App() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'ai-verdict-app'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-background" />
        <div className="container relative mx-auto px-6 py-16 md:py-24">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-8">
              Astrophysicist or a Doctor- Which remains relevant in the coming years? - An AI's verdict
            </h1>
            <div className="relative rounded-lg overflow-hidden shadow-2xl border border-border/50">
              <img
                src="/assets/generated/hero-astrophysicist-doctor-ai.dim_1600x900.png"
                alt="Astrophysics and Medicine in the Age of AI"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <article className="container mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl mx-auto">
            <section className="space-y-6 text-foreground/90 leading-relaxed">
              <p className="text-xl md:text-2xl font-serif text-foreground/95 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-1 first-letter:float-left">
                We stand at an unprecedented inflection point in human history. Artificial intelligence is not merely
                augmenting our capabilities—it is fundamentally reshaping the landscape of professional relevance at an
                exponential pace. From legal analysis to diagnostic radiology, from financial modeling to creative
                writing, domains once considered bastions of human expertise are being transformed by algorithmic
                intelligence.
              </p>

              <p className="text-lg text-foreground/90">
                The velocity of this transformation is staggering. What took decades in previous industrial revolutions
                is now unfolding in mere years, sometimes months. Machine learning models are achieving superhuman
                performance in pattern recognition, data synthesis, and predictive analytics. The question is no longer
                whether AI will impact your field, but rather how profoundly and how soon.
              </p>

              <p className="text-lg text-foreground/90">
                Yet amid this technological maelstrom, a crucial insight emerges: <strong className="text-primary font-semibold">the
                most valuable human capacity is not the ability to perform routine cognitive tasks, but rather the
                capacity for lateral thinking, creative synthesis, and out-of-the-box problem-solving.</strong> The
                professionals who will thrive are not those who compete with AI on its terms, but those who leverage it
                while bringing uniquely human qualities—intuition, ethical reasoning, contextual understanding, and
                innovative thinking—to bear on complex challenges.
              </p>

              <p className="text-lg text-foreground/90">
                Whether you're drawn to the cosmic mysteries explored by astrophysicists or the intricate biological
                systems navigated by physicians, the key to enduring relevance lies not in the specific domain you
                choose, but in how you approach problems within that domain. Can you ask questions that haven't been
                asked? Can you synthesize insights across disciplines? Can you identify problems worth solving that
                algorithms cannot yet perceive?
              </p>

              <p className="text-lg text-foreground/90">
                Both astrophysics and medicine demand rigorous analytical thinking, but they also reward creativity,
                curiosity, and the courage to challenge established paradigms. In an age where AI can process data at
                superhuman speeds, the human edge lies in knowing which questions to ask, which problems matter, and
                how to navigate the ambiguous, messy reality that exists beyond clean datasets.
              </p>
            </section>

            {/* Verdict Section */}
            <section className="mt-16 pt-12 border-t border-border/40">
              <div className="bg-accent/10 rounded-lg p-8 md:p-12 border border-accent/20">
                <p className="text-xl md:text-2xl font-serif text-foreground/95 leading-relaxed mb-6">
                  However, if you truly must choose between these two noble paths—if you seek a definitive answer to
                  guide your journey—then I present to you my carefully considered, data-driven, algorithmically
                  optimized final verdict:
                </p>
                <div className="flex justify-center">
                  <a
                    href="https://youtu.be/dQw4w9WgXcQ?si=gzsmRBQxQgK5430J"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg rounded-md hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
                  >
                    My Final Verdict
                  </a>
                </div>
              </div>
            </section>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>© {currentYear}</span>
            <span className="hidden md:inline">·</span>
            <span className="flex items-center gap-1.5">
              Built with <Heart className="w-4 h-4 text-destructive fill-destructive" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
