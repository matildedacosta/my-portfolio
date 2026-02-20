'use client';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-screen flex items-center justify-center bg-linear-to-br from-surface to-background pt-16"
    >
      {/* Top-left M — upside down */}
      <span
        className="font-logo absolute text-primary font-bold opacity-[0.07] pointer-events-none select-none"
        aria-hidden="true"
        style={{
          fontSize: 'clamp(160px, 30vw, 480px)',
          lineHeight: 1,
          top: 'calc(4rem - 10%)',
          left: '-3%',
          transform: 'rotate(180deg)',
        }}
      >
        M
      </span>

      {/* Bottom-right M — normal */}
      <div
        className="font-logo absolute bottom-0 right-0 pointer-events-none select-none overflow-hidden leading-none"
        aria-hidden="true"
      >
        <span
          className="block text-primary font-bold opacity-[0.07]"
          style={{ fontSize: 'clamp(160px, 30vw, 480px)', lineHeight: 1, transform: 'translate(25%, 25%)' }}
        >
          M
        </span>
      </div>

      <div className="section-container">
        <div className="text-center flex flex-col gap-10 md:gap-12">
          <div id="hero-section-title-and-description" className="flex flex-col gap-4">
            <h1
              id="hero-title"
              className="text-black leading-tight mx-auto text-3xl md:text-4xl lg:text-5xl font-semibold min-h-[1.5em]"
            >
              Frontend developer.
              <br className="md:hidden" /> Product thinker.
              <br className="md:hidden" />{' '}
              <span className="text-primary">Nothing gets lost in translation.</span>
            </h1>

            <div id="hero-description" className="text-black text-base md:text-lg">
              <p>
                I've spent 3+ years inside startup and product teams - close enough to the product
                decisions to understand them, and technical enough to execute them properly.
              </p>
            </div>
          </div>

          <div
            id="hero-key-words-services"
            className="flex flex-wrap justify-center gap-2 md:gap-4 lg:gap-6"
          >
            <div className="text-center">
              <div className="text-black text-sm md:text-lg lg:text-lg font-medium">
                Landing Pages & Marketing Sites
              </div>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary self-center"></div>
            <div className="text-center">
              <div className="text-black text-sm md:text-lg lg:text-lg font-medium">
                Frontend Project Lead
              </div>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary self-center"></div>
            <div className="text-center">
              <div className="text-black text-sm md:text-lg lg:text-lg font-medium">
                Embedded Frontend Developer
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="cursor-pointer font-semibold px-8 py-3 bg-primary text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all"
            >
              Start a Conversation
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="cursor-pointer px-8 py-3 bg-surface text-black rounded-lg border border-secondary hover:border-primary hover:shadow-md transition-all"
            >
              View Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
