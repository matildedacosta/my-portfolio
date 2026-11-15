import { ImageWithFallback } from '@/components/Image/ImageWithFallback';

export function AboutMeContent() {
  return (
    // Plain block layout (not flex) so the image can be floated at lg — floats
    // are ignored on flex children.
    <div className="text-sm leading-relaxed text-black md:text-base">
      <div className="mb-4 w-full max-w-[12rem] md:float-left md:mb-2 md:mr-6 md:w-48 md:max-w-none">
        <ImageWithFallback
          src="/matilde-da-costa.jpg"
          alt="Matilde da Costa"
          width={917}
          height={837}
          // Shown at up to 12rem wide (w-48 from md up).
          sizes="12rem"
          // Above the fold whenever /about is opened, so load it straight away.
          preload
          className="h-auto w-full rounded-[8px] md:rounded-[10px] lg:rounded-[12px]"
        />
      </div>

      <p className="mb-4">Alô! My name is Matilde da Costa.</p>

      <p className="mb-4">
        <span className="font-semibold">
          I&apos;ve created digitalcasa to help anyone who wants a digital home for their business
          or their craft
        </span>
        , whether that&apos;s a portfolio, a marketing website, or an app. It should be an
        inviting space, one where whoever arrives understands straight away what you want to
        share with the world. My role is to{' '}
        <span className="font-semibold">take your intention and translate it into something
        real</span>
        : a place that invites the right people to knock, take a proper house tour, and get to
        know exactly what you want to share.
      </p>

      <p className="mb-4 italic">Now, a little bit about me and my journey here...</p>

      <p className="mb-4">
        I am an avid student, and I have been learning as much as I can from a variety of
        different avenues of knowledge. I have studied Music and Pedagogy, alongside Web
        Development and its many intricacies. In learning Web Development, I dove into the world
        of Frontend, gaining the tools to apply good UX/UI design practices, investigating and
        orchestrating Frontend Architecture with longevity, scalability, and security in mind, and
        absorbing the many nuances within each of these fields.
      </p>

      <p className="mb-4 font-semibold">
        I believe all these experiences have lifted me up and given me the tools, discipline, and
        creativity to be a confident, knowledgeable, and reliable professional.
      </p>

      <p className="mb-4">
        Alongside this constant search for improvement, I have 3+ years of experience working as
        a Software Developer at various startup companies, and recently I started my journey as a
        Freelance Frontend Developer.
      </p>

      <p className="mb-4">
        I have led projects, built architecture and systems for frontend projects, and
        collaborated within skilled, fast-paced teams. I have also helped solopreneurs and
        businesses launch their official marketing websites, the home of their business. I talk
        in more detail about some of the projects I was lucky enough to help launch in my
        Projects section, so feel free to visit that room!
      </p>

      <p className="mb-4">
        In summary,{' '}
        <span className="font-semibold">
          I work at the intersection of product, design, and engineering.
        </span>{' '}
        I communicate clearly, document properly, and make it easy for everyone around me
        (founders, designers, backend developers) to stay aligned.
      </p>

      <p className="mb-4 font-semibold">
        I would absolutely love to help you build a home for your business. Paint the walls, set
        up the furniture, or lend a hand to your construction team.
      </p>

      <p>Let&apos;s work together!</p>
    </div>
  );
}
