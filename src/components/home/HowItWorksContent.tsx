const ICONS = '/home-svgs/how-it-works';

const STEPS = [
  {
    label: 'Step 1 · Discovery',
    icon: 'step-1-discovery.svg',
    title: 'You knock on the door',
    text: 'We get to know your project. A call is ideal, but email works too: send what you have in mind, your deadlines, your branding and anything else that matters for the kind of project you need.',
  },
  {
    label: 'Step 2 · Proposal',
    icon: 'step-2-proposal.svg',
    title: 'We draw the blueprint',
    text: 'I turn everything from discovery into a clear proposal: the context, the scope, the deadlines and whatever else you need to make a decision.',
  },
  {
    label: 'Step 3 · Build',
    icon: 'step-3-build.svg',
    title: 'The walls go up',
    text: "Once we agree on the proposal, I get building on my own. You'll hear from me often, and together we set how regularly we check in and share feedback. The agreed rounds of changes are included.",
  },
  {
    label: 'Step 4 · Full delivery',
    icon: 'step-4-delivery.svg',
    title: 'You get the keys',
    text: "You get the finished work with documentation written for whoever picks it up next, whether that's designers, product owners, marketing or developers, plus the full standard technical handover.",
  },
];

const OPTIONS = [
  {
    icon: 'option-single-project.svg',
    title: 'Single project',
    text: 'We go through the four rooms once, from discovery to delivery, and you walk away with everything you need.',
  },
  {
    icon: 'option-ongoing-work.svg',
    title: 'Ongoing work',
    text: 'We start with a first call to get to know each other and the work, then shape how we keep going from there.',
  },
];

function Option({ icon, title, text }: (typeof OPTIONS)[number]) {
  return (
    <div className="hiw-option">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${ICONS}/${icon}`} alt="" />
      <div>
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

// The process as building a house: four steps joined by a dashed trail (a row
// from lg up, a timeline below), then the two ways of working together.
export function HowItWorksContent() {
  return (
    // Fixed width from lg up, like Projects, so the four steps have room.
    <div className="hiw flex flex-col gap-4 lg:w-[46rem] xl:w-[58rem]">
      <div>
        <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">
          From the first knock to the keys
        </h3>
        <p className="text-sm font-light text-black/70 lg:text-base">
          Every digital home goes up the same way, one room at a time, so you always know where
          things stand and what comes next.{' '}
          <span className="font-semibold">
            You can stay for a single project, or move in for ongoing work.
          </span>
        </p>
      </div>

      <div className="h-px bg-primary/10" aria-hidden="true" />

      <div className="hiw-steps">
        <div className="hiw-trail" aria-hidden="true" />
        <ol>
          {STEPS.map(({ label, icon, title, text }) => (
            <li key={label} className="hiw-step">
              <span className="hiw-badge">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ICONS}/${icon}`} alt="" />
              </span>
              <div className="hiw-text">
                <span className="hiw-pill">{label}</span>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="hiw-options">
        <Option {...OPTIONS[0]} />
        <span className="hiw-or" aria-hidden="true">
          or
        </span>
        <Option {...OPTIONS[1]} />
      </div>
    </div>
  );
}
