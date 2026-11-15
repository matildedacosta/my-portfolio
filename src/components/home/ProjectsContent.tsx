'use client';

import { ChevronLeft, ChevronRight, ExternalLink, Lock } from 'lucide-react';
import { useRef, useState } from 'react';
import { goTo, useRoomPath } from '@/components/home/navigation';
import { ImageWithFallback } from '@/components/Image/ImageWithFallback';
import { Select } from '@/components/core/Select';
import { RoomHeader } from '@/components/home/RoomHeader';
import { ScrollTabs } from '@/components/home/ScrollTabs';
import { WallPicker } from '@/components/home/WallPicker';
import {
  DEFAULT_PROJECT_IMAGE,
  PROJECT_GALLERIES,
  type HomeProject,
  type ProjectImage,
} from '@/utils/data/home-projects';

// Opening a frame goes to its first project's URL.
const galleryHref = (index: number) => `/projects/${PROJECT_GALLERIES[index].projects[0].slug}`;

const FRAMES = PROJECT_GALLERIES.map(({ frame, label }, index) => ({
  src: frame,
  label,
  href: galleryHref(index),
}));

// Which gallery and project a /projects/<slug> URL points to.
function findProject(slug?: string) {
  for (const [galleryIndex, gallery] of PROJECT_GALLERIES.entries()) {
    const projectIndex = gallery.projects.findIndex((project) => project.slug === slug);
    if (projectIndex !== -1) return { galleryIndex, projectIndex };
  }
  return null;
}

// Light strip with a lock icon, for things that can't be shown publicly.
function PrivateNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full items-center gap-2 bg-[#F4EFF175] px-3 py-2 text-sm font-light text-[#5a3a44]">
      <Lock size={16} className="shrink-0" />
      <span>{children}</span>
    </div>
  );
}

// A project's photos: swipeable (scroll-snap), with arrows over the image and
// dots below when there's more than one. Screenshots are cropped from the
// top so the page's header and hero always show.
function ProjectPhotos({ images }: { images: ProjectImage[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const hasMany = images.length > 1;

  const onScroll = () => {
    const el = trackRef.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-full">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="scrollbar-hide flex aspect-video w-full snap-x snap-mandatory overflow-x-auto rounded-[8px] border border-primary/10 md:rounded-[10px]"
        >
          {images.map((image) =>
            image.video ? (
              <div key={image.src} className="h-full w-full shrink-0 snap-center overflow-hidden">
                <video
                  src={image.src}
                  poster={image.video.poster}
                  aria-label={image.alt}
                  controls
                  muted
                  playsInline
                  preload="none"
                  className={`h-full w-full object-cover object-top ${
                    image.video.hideBrowserBar ? 'origin-bottom scale-[1.07]' : ''
                  }`}
                />
              </div>
            ) : (
              <div key={image.src} className="relative h-full w-full shrink-0 snap-center">
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  fill
                  // The photos take ~45% of the modal from md up, full width below.
                  sizes="(min-width: 1280px) 30rem, (min-width: 768px) 45vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            )
          )}
        </div>

        {hasMany && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#FDFDFD]/90 text-[#855866] shadow-[1.5px_1px_0_0_#E1D2D6] transition-opacity hover:opacity-80 disabled:opacity-0"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === images.length - 1}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#FDFDFD]/90 text-[#855866] shadow-[1.5px_1px_0_0_#E1D2D6] transition-opacity hover:opacity-80 disabled:opacity-0"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {hasMany && (
        <div className="flex items-center gap-1.5">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-5 bg-[#855866]' : 'w-2 bg-[#E1D2D6]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// One project's "museum label": photos on the left (top on mobile), then
// company + link, title, description and tech pills.
function ProjectLabel({ project }: { project: HomeProject }) {
  const isComingSoon = project.status === 'coming-soon';

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
      <div className="relative shrink-0 md:w-[45%]">
        <ProjectPhotos
          images={project.images ?? [{ src: DEFAULT_PROJECT_IMAGE, alt: project.title }]}
        />
        {isComingSoon && (
          <span className="absolute left-2 top-2 rounded-[6px] bg-[#855866] px-2 py-0.5 text-xs font-medium text-[#FDFDFD] shadow-[1.5px_1px_0_0_#E1D2D6]">
            Coming soon
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2 md:flex-1">
        <div className="flex items-center gap-1.5 text-sm font-medium text-[#855866]">
          <span>{project.company}</span>
          {project.url && !isComingSoon && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.company}`}
              className="transition-opacity hover:opacity-70"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
        <h4 className="text-lg font-semibold text-black lg:text-xl">{project.title}</h4>
        <p className="text-sm leading-relaxed text-black">{project.description}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-[8px] border border-primary/15 bg-primary/10 px-3 py-1 text-sm text-black md:rounded-[10px]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsContent() {
  // The wall is /projects; each project is /projects/<slug>, which opens its
  // gallery on that project's tab.
  const { sub } = useRoomPath();
  const found = findProject(sub);
  const gallery = found ? PROJECT_GALLERIES[found.galleryIndex] : null;
  const activeProject = found?.projectIndex ?? 0;
  // Remembered so the mobile carousel reopens on the frame just visited.
  const [lastGallery, setLastGallery] = useState(found?.galleryIndex ?? 0);

  const openGallery = (index: number) => {
    setLastGallery(index);
    goTo(galleryHref(index));
  };

  // Switching tabs replaces the URL rather than adding a history entry, so
  // the back button leaves the gallery instead of stepping through tabs.
  const openProject = (index: number) => {
    if (gallery) goTo(`/projects/${gallery.projects[index].slug}`, { replace: true });
  };

  return (
    // Fixed width from lg up (the dialog otherwise sizes to its content), so
    // the modal doesn't jump sideways moving between the wall and each type;
    // the height still follows the content.
    <div className="flex flex-col gap-4 lg:w-[46rem] xl:w-[58rem]">
      {/* Intro + divider only on the gallery wall — each type of project
          goes straight to its tabs. */}
      {!gallery && (
        <>
          <div>
            <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">
              The gallery wall
            </h3>
            <p className="text-sm font-light text-black/70 lg:text-base">
              I&apos;ve had the privilege and joy of helping build digital homes for businesses
              across all kinds of fields, from finance to the music industry to the environmental
              sector.{' '}
              <span className="font-semibold">
                Take a stroll down the hall and stop at whichever frame catches your eye.
              </span>
            </p>
          </div>

          <div className="h-px bg-primary/10" aria-hidden="true" />
        </>
      )}

      {gallery ? (
        <div className="flex flex-col gap-4">
          <RoomHeader
            rootLabel="Gallery"
            currentLabel={gallery.label}
            backLabel="Back to the gallery wall"
            onBack={() => goTo('/projects')}
          />
          {/* Tab strip from md up, a select on mobile. */}
          <div className="hidden md:block">
            <ScrollTabs
              tabs={gallery.projects.map(({ tabLabel, slug }) => ({
                label: tabLabel,
                href: `/projects/${slug}`,
              }))}
              activeIndex={activeProject}
              onChange={openProject}
            />
          </div>
          <Select
            className="md:hidden"
            compact
            ariaLabel="Project"
            value={gallery.projects[activeProject].tabLabel}
            onChange={(label) =>
              openProject(gallery.projects.findIndex((p) => p.tabLabel === label))
            }
            options={gallery.projects.map(({ tabLabel }) => tabLabel)}
          />
          <ProjectLabel
            key={gallery.projects[activeProject].tabLabel}
            project={gallery.projects[activeProject]}
          />
          {gallery.projects[activeProject].note && (
            <PrivateNote>{gallery.projects[activeProject].note}</PrivateNote>
          )}
          {gallery.disclaimer && <PrivateNote>{gallery.disclaimer}</PrivateNote>}
        </div>
      ) : (
        <WallPicker
          items={FRAMES}
          onSelect={openGallery}
          initialIndex={lastGallery}
          effect="frame"
          playOnTap
          mobileItemClassName="max-w-[14rem]"
          desktopItemClassName="max-w-[13rem]"
        />
      )}
    </div>
  );
}
