'use client';

import {
  ArrowRight,
  ChevronDown,
  Code2,
  Layout,
  Megaphone,
  Palette,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { useRef, useState } from 'react';

// Same categories/icons as the live site's Skills section (Frontend
// Development renamed to Software Development, to not read as frontend-only
// now that it also covers React Native/Firebase/CMS/Backoffice work).
// Software Development and Testing, Quality & Architecture keep the extra
// skills picked up along the way (React Native, Firebase, CMS, Backoffice,
// Design Patterns, error handling, Swagger) even though they're separate
// again.
// Marketing & Analytics is new, not on the live site yet.
const SKILL_CATEGORIES = [
  {
    icon: Code2,
    title: 'Software Development',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'State Management',
      'HTML/CSS',
      'Data visualisation',
      'React Native',
      'Firebase',
      'CMS',
      'Backoffice',
    ],
  },
  {
    icon: Palette,
    title: 'Design & Prototyping',
    skills: [
      'Framer',
      'Figma',
      'Prototyping',
      'UI Layouts',
      'Component Libraries',
      'Design System Implementation',
    ],
  },
  {
    icon: Layout,
    title: 'UI Development & Styling',
    skills: ['Chakra UI', 'TailwindCSS', 'CSS Architecture', 'Design-to-Code Implementation'],
  },
  {
    icon: Wrench,
    title: 'Tools & Workflow',
    skills: ['Git', 'Storybook', 'npm / yarn', 'Agile Methodologies', 'Jira', 'Notion'],
  },
  {
    icon: ShieldCheck,
    title: 'Testing, Quality & Architecture',
    skills: [
      'Jest',
      'Playwright',
      'Frontend Architecture',
      'Unit Testing',
      'Error Monitoring',
      'Code Review',
      'Design Patterns',
      'Error handling connection with backend',
      'Swagger',
    ],
  },
  {
    icon: Users,
    title: 'Collaboration & Process',
    skills: [
      'Cross-functional Collaboration',
      'Product Thinking',
      'Stakeholder Communication',
      'Technical Documentation',
      'Async Communication',
    ],
  },
  {
    icon: Megaphone,
    title: 'Marketing & Analytics',
    skills: ['SEO', 'Loops', 'GoHighLevel (GHL)', 'Google Tag Manager (GTM)', 'PostHog'],
  },
];

export function SkillsContent() {
  // Each box toggles independently — more than one can be open at a time.
  // All closed when the modal first opens.
  const [openSet, setOpenSet] = useState<Set<number>>(new Set());
  const boxRefs = useRef<Array<HTMLDivElement | null>>([]);

  const toggle = (index: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  // Once a box's expand transition finishes, scroll it fully into view —
  // without this, opening one further down (e.g. the last category) can
  // leave its newly revealed skills below the fold until you scroll manually.
  const onExpandTransitionEnd = (index: number, propertyName: string) => {
    if (propertyName !== 'grid-template-rows' || !openSet.has(index)) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    boxRefs.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">My box of tools and wires</h3>
        <p className="text-sm font-light text-black/70 lg:text-base">
          I have been lucky enough to work across a variety of projects and curious enough to
          ask questions and keep learning. Here&apos;s a glimpse of the skills I&apos;ve picked up
          along the way.
        </p>
      </div>

      <div className="h-px bg-primary/10" aria-hidden="true" />

      {/* Toggle boxes — each expands in height to reveal its skills, rather
          than switching between tabs */}
      <div className="flex flex-col gap-2">
        {SKILL_CATEGORIES.map(({ icon: Icon, title, skills }, index) => {
          const isOpen = openSet.has(index);

          return (
            <div
              key={title}
              ref={(el) => {
                boxRefs.current[index] = el;
              }}
              className="overflow-hidden rounded-[8px] bg-[#F4EFF1] md:rounded-[10px] lg:rounded-[12px]"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm font-semibold text-black"
              >
                <Icon size={16} className="shrink-0 text-primary" />
                <span className="flex-1">{title}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-primary transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* The grid-rows 0fr/1fr trick animates to/from "auto" height
                  without needing to measure content in JS. */}
              <div
                onTransitionEnd={(e) => onExpandTransitionEnd(index, e.propertyName)}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-1.5 px-3 pb-3">
                    {skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-2 text-sm text-black">
                        <ArrowRight size={14} className="shrink-0 text-primary" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
