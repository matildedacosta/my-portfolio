import { Github, Linkedin, Mail } from 'lucide-react';

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/matildedacosta', Icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/matildedacosta/', Icon: Linkedin },
  { label: 'Email', href: 'mailto:matildecosta.freelancing@gmail.com', Icon: Mail },
];

export function DraftFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 text-[10px] md:px-8 md:py-3.5 md:text-[11px] lg:px-10 lg:py-4 lg:text-xs">
      <p>
        <span className="font-[family-name:var(--font-draft-logo)]">digitalcasa</span> &middot;
        Freelance Product Developer,
        based in Portugal, open to remote.
      </p>

      <div className="flex items-center gap-2.5 md:gap-3">
        {SOCIALS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="transition-opacity hover:opacity-70"
          >
            <Icon size={14} className="h-3.5 w-3.5 md:h-4 md:w-4" />
          </a>
        ))}
      </div>
    </footer>
  );
}
