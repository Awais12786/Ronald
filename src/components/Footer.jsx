import ScrollReveal from "./ScrollReveal";

export default function Footer() {
  return (
    <footer className="bg-primary pt-24 pb-12 text-surface">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 px-8 w-full max-w-screen-2xl mx-auto mb-20">
        <ScrollReveal>
          <div>
            <span className="text-3xl font-black text-surface mb-6 block uppercase">
              RONALD BLAHNIK
            </span>
            <p className="text-surface/60 mb-8 max-w-xs">
              Retired C-suite executive and business partner who understands how business units must operate cohesively to maximize outcomes.
            </p>
            <div className="flex gap-4 mb-8">
              <a
                href="mailto:ron@blahnikconsultingservices.com"
                className="w-10 h-10 rounded-full border border-surface/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">
                  alternate_email
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/ronaldblahnik/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-surface/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
            <a
              href="#contact"
              className="inline-block text-center bg-secondary text-white px-8 py-3 rounded-full font-bold w-full hover:bg-secondary/90 transition-colors"
            >
              LET'S CONNECT
            </a>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div>
            <h5 className="font-headline font-bold uppercase tracking-widest text-secondary-container mb-8">
              Explorar
            </h5>
            <ul className="space-y-4">
              <li>
                <a
                  href="#hero"
                  className="text-surface/80 hover:text-surface transition-colors cursor-pointer block"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="text-surface/80 hover:text-surface transition-colors cursor-pointer block"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-surface/80 hover:text-surface transition-colors cursor-pointer block"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-surface/80 hover:text-surface transition-colors cursor-pointer block"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div>
            <h5 className="font-headline font-bold uppercase tracking-widest text-secondary-container mb-8">
              Expertise
            </h5>
            <ul className="space-y-4">
              <li>
                <span className="text-surface/80 cursor-default">
                  Board-Focused Advisory
                </span>
              </li>
              <li>
                <span className="text-surface/80 cursor-default">
                  C-Suite Consultancy
                </span>
              </li>
              <li>
                <span className="text-surface/80 cursor-default">
                  Fractional Leadership
                </span>
              </li>
              <li>
                <span className="text-surface/80 cursor-default">
                  Rising Star Coaching
                </span>
              </li>
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div>
            <h5 className="font-headline font-bold uppercase tracking-widest text-secondary-container mb-8">
              Connect
            </h5>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://www.linkedin.com/in/ronaldblahnik/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-surface/80 hover:text-surface transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <span className="text-surface/80 cursor-default opacity-50">
                  Website
                </span>
              </li>
            </ul>
          </div>
        </ScrollReveal>
      </div>
      <ScrollReveal>
        <div className="max-w-screen-2xl mx-auto px-8 mb-12">
          <div className="grid grid-cols-5 gap-4">
            <img
              alt="Ron Blahnik Portfolio 1"
              className="aspect-square object-cover rounded-lg"
              src="/beatriz-portrait.png"
            />
            <img
              alt="Ron Blahnik Portfolio 2"
              className="aspect-square object-cover rounded-lg"
              src="/beatriz-bio.png"
            />
            <img
              alt="Ron Blahnik Portfolio 3"
              className="aspect-square object-cover rounded-lg"
              src="/beatriz-creative.png"
            />
            <img
              alt="Ron Blahnik Portfolio 4"
              className="aspect-square object-cover rounded-lg"
              src="/beatriz-event.png"
            />
            <img
              alt="Ron Blahnik Portfolio 5"
              className="aspect-square object-cover rounded-lg"
              src="/beatriz-corporate.png"
            />
          </div>
        </div>
      </ScrollReveal>
      <div className="border-t border-surface/10 pt-12 px-8 w-full max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-headline text-sm tracking-wide text-surface/60 uppercase">
          © 2026 RONALD BLAHNIK. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-8">
          <a
            className="text-sm font-bold hover:text-secondary-container transition-colors"
            href="#hero"
          >
            BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
