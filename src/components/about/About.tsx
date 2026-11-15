'use client';

import {
  ArrowRightLeft,
  Briefcase,
  GitCommit,
  HeartHandshake,
  Layers,
  Lightbulb,
  MessageSquare,
  Radio,
  Search,
} from 'lucide-react';
import { ImageWithFallback } from '../Image/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="section-py bg-off-white flex flex-col items-center">
      <div className="section-container section-gap">
        <div className="text-center">
          <h2 className="text-black mb-2 text-lg md:text-xl lg:text-2xl font-semibold">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-black text-sm md:text-md lg:text-lg">
                I'm a Product Frontend Developer with 3+ years of experience embedded in startup
                teams —{' '}
                <span className="font-semibold">
                  from early-stage products finding their shape to established platforms being
                  scaled and refined
                </span>
                .
              </p>
              <p className="text-black text-sm md:text-md lg:text-lg">
                I work at the{' '}
                <span className="font-semibold">
                  intersection of product, design and engineering{' '}
                </span>
                . That means I don't just build what's in the ticket — I ask why it's there, flag
                what's missing, and make sure what ships actually works for the people using it.
              </p>
              <p className="text-black text-sm md:text-md lg:text-lg">
                <span className="font-semibold">What sets me apart?</span> I've led frontend
                initiatives end-to-end — from architecture proposals to design system implementation
                to error handling strategies. I communicate clearly, document properly, and make it
                easy for everyone around me — founders, designers, backend developers — to stay
                aligned.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 pt-4">
              <div className="flex items-start gap-4 p-4 bg-surface rounded-2xl">
                <div className="text-primary mt-1">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <div className="text-black mb-1 font-semibold">Product Mindset</div>
                  <div className="text-black font-light">
                    I understand the "why" behind what we're building, not just the "how"
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-surface  rounded-2xl">
                <div className="text-primary mt-1">
                  <ArrowRightLeft size={24} />
                </div>
                <div>
                  <div className="text-black mb-1 font-semibold">End-to-End Ownership</div>
                  <div className="text-black font-light">
                    From architecture decisions to final polish, I see things through
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-surface rounded-2xl">
                <div className="text-primary mt-1">
                  <Radio size={24} />
                </div>
                <div>
                  <div className="text-black mb-1 font-semibold">Clear Communication</div>
                  <div className="text-black font-light">
                    You'll always know where things stand and why decisions were made
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-full w-full">
            <div className="absolute inset-0 bg-primary rounded-3xl transform rotate-3"></div>
            <div className="relative h-full w-full aspect-square rounded-3xl overflow-hidden bg-surface">
              <ImageWithFallback
                src="/matilde-da-costa.jpg"
                alt="portrait-image"
                width={917}
                height={837}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
