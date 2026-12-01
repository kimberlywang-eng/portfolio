import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    "Kimberly Wang: technical program/project manager with a UT Austin BS ChemE (Honors) and Computing Certificate. Associate Project Manager at Walt Disney Imagineering. Former 2x Tesla intern, Woven by Toyota intern, Texas Guadaloop president.",
};

const STATS = [
  'UT Austin, BS ChemE (Honors)',
  'Computing Certificate',
  'Los Angeles, CA',
  '9+ countries traveled',
  'Mercedes-AMG Engineering Programme Workshop',
];

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <Reveal>
        <div className="flex flex-col md:flex-row gap-8 items-start mb-14">
          {/* mx-auto on mobile only: flex-col's cross axis is horizontal, so
              without this the photo sits pinned to the left edge instead of
              centered once the layout stacks. md:mx-0 keeps the desktop
              side-by-side layout untouched. */}
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border border-border shrink-0 mx-auto md:mx-0">
            <Image
              src="/images/profile-square.jpg"
              alt="Kimberly Wang smiling at Nyhavn in Copenhagen, Denmark"
              fill
              sizes="(min-width: 768px) 320px, 256px"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <p className="font-mono text-xs text-accent mb-2">about</p>
            <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-3">
              Chemical engineer. Builder. Storyteller.
            </h1>
            <p className="text-ink-muted max-w-xl">
              Someone who genuinely believes the impossible is just the possible that hasn&apos;t
              been tried yet.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {STATS.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-bg-soft px-3 py-1.5 text-xs text-ink-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="prose-content max-w-2xl">
        <Reveal>
          <p>
            Hi, I&apos;m Kimberly, a BS Chemical Engineering (Honors) graduate from UT Austin with a
            Certificate in Elements of Computing, and currently an Associate Project Manager at
            Walt Disney Imagineering, where I work on projects for Tokyo Disneyland and Tokyo
            DisneySea.
          </p>
          <p>If that sounds like a lot of different things, you&apos;re right.</p>
          <p>
            This website started as a winter-break project after my first coding class, and it
            never really stopped. I learn best by applying, not just reading about it, so I wanted
            a place to document what I was building and figuring out, mostly for myself, but also
            for anyone else who could use the reminder that the road isn&apos;t a straight line.
            I&apos;ve been rejected a lot more than I&apos;ve been accepted. This site is the best, full
            picture of that, not just the highlight reel, and proof that it&apos;s worth trying again
            anyway.
          </p>
          <p>
            The case studies document how I think through problems; the blog documents how
            I&apos;ve grown as a person.
          </p>
        </Reveal>

        <Reveal>
          <h2>Where it started</h2>
          <p>
            As a kid, honestly, I just wanted to explore and have fun. Camping trips, LEGO sets
            pulled apart and rebuilt, and one very stubborn stretch spent learning to ride a bike,
            where I told my dad flatly I couldn&apos;t do it without training wheels. Then one day it
            just clicked, which saved me more time than I could have known: a few years later I was
            living in Copenhagen, the cycling capital of the world, for a Maymester abroad {' '}
            <Link href="/blog/denmark-study-abroad" className="text-accent underline hover:text-accent/80">
              [click here to read about it]
            </Link>
             .
          </p>
          <p>
            Closer to home, I spent a lot of weekends at Texas state parks, watching alligators from
            a safe distance and catching tadpoles by the pond with my hands cupped like a net. All of
            it came from the same place: a real, stubborn fascination with exploring whatever I
            didn&apos;t understand yet. That fascination is the root of everything that came after.
          </p>
          <p>
            In high school, that curiosity turned into joining FIRST Robotics, my first real taste
            of building something with a team under a deadline. It also turned into a running debate
            with my chemistry teacher about whether coffee was secretly a scam (I&apos;m still not
            fully convinced I was wrong). Ask almost any chemical engineer why they picked the
            major, and the honest answer is usually the same: they liked chemistry in high school.
            I&apos;m no exception.
          </p>
          <p>
            ChemE taught me how to ask the right questions: why does this behave this way, where
            does the process break down, what does the system look like five steps ahead and five
            behind. The Computing Certificate gave me a second language: Python, SQL, building
            things that actually do something. I started curious about technology and ended up
            building with it.
          </p>
        </Reveal>

        <Reveal>
          <h2>Texas Guadaloop: where everything changed</h2>
          <p>
            Sophomore year (COVID during my freshman year) I walked into a Texas Guadaloop meeting, a student team building an
            actual hyperloop pod, and it clicked immediately. Over the next few years I went from
            new member to president: raised $33,000, built budget and timeline plans from scratch,
            presented to the Dean and executive board, and hosted EuroTube&apos;s R&amp;D Director at
            SXSW 2023.
          </p>
        </Reveal>

        <Reveal>
          <h2>Eight months that redefined everything: Tesla</h2>
          <p>
            Texas Guadaloop gave me real experience outside my chemical engineering degree, and
            it&apos;s exactly what I leaned on when I presented my work to my soon-to-be boss in the
            panel interview for my first-ever internship, at Tesla. I grew faster there than
            anywhere else so far. They pushed me hard, and I grew to meet it.
          </p>
          <p>
            I ended up staying eight months at Gigafactory Texas, first as a Manufacturing
            Engineering co-op, then as a Material Flow Automation Engineering intern after an
            internal transfer. SolidWorks and AutoCAD Plant 3D daily, DEM powder-flow simulations,
            and a crash course in how different designing a part is from manufacturing it, and how
            different that is again from mass manufacturing.
          </p>
        </Reveal>

        <Reveal>
          <h2>Around the world: Denmark → Tokyo</h2>
          <p>
            Studying abroad in Copenhagen in spring 2022, junior year, felt like the fulfillment of
            a childhood dream of traveling the world. Two years later, in summer 2024, Woven by
            Toyota brought me overseas again, this time to Tokyo, as a Systems Engineering intern.
          </p>
          <p>
            I landed speaking almost no Japanese, working inside a Japanese company&apos;s culture and
            business norms for the first time. The first few weeks were genuinely hard: constant
            translation apps, communication that demanded far more explicit documentation than I
            was used to, and a real learning curve on how decisions actually get made in a Japanese
            workplace. I pushed through it, and within three months I was presenting engineering
            work directly to Toyota executives.
          </p>
          <p>
            I didn&apos;t know it then, but that discomfort was preparation. Less than two years
            later, that same cross-cultural fluency is exactly what let me step into the Tokyo
            Portfolio at Walt Disney Imagineering and do the job well from day one. One open door,
            it turns out, can open several more you didn&apos;t see coming.
          </p>
        </Reveal>

        <Reveal>
          <h2>Making the impossible possible: Walt Disney Imagineering</h2>
          <p>
            In January 2025 I joined Imagineering as a PM intern, working on Disneyland Park and
            Disney California Adventure. In October 2025 I transferred to the Tokyo Portfolio. In
            February 2026 I converted to full-time Associate Project Manager, a full-circle moment
            less than two years after landing in Tokyo barely speaking the language.
          </p>
        </Reveal>

        <Reveal>
          <h2>Beyond the résumé</h2>
          <p>
            I&apos;ve TA&apos;d a management information systems course at UT Austin&apos;s McCombs School of
            Business, worked in research labs studying nanocrystals and graphene biosensors, and
            attended the Mercedes-AMG High-Performance Powertrains Engineering Programme Workshop.
            I&apos;ve traveled to 9+ countries, and I built this website after my first coding class
            because I genuinely can&apos;t stop learning things outside a syllabus. None of it was
            required. All of it is who I am.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-accent/15 border border-accent/50 px-5 py-2.5 text-sm text-accent hover:bg-accent/25 transition-colors"
            >
              Read my story <ArrowRight size={14} />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-border-soft px-5 py-2.5 text-sm text-ink-muted hover:text-ink transition-colors"
            >
              See my projects
            </Link>
            {site.resumeHref && (
              <a
                href={site.resumeHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-soft px-5 py-2.5 text-sm text-ink-muted hover:text-ink transition-colors"
              >
                <Download size={14} /> Download resume
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
