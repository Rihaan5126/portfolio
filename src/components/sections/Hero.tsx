import Image from "next/image";
import { getProject, profile, socialLinks } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { BuildIntro } from "@/components/intro/BuildIntro";

const linkedin = socialLinks.find((link) => link.icon === "linkedin");
const abyss = getProject("abyss");
const strata = getProject("strata");

/**
 * Elements marked `data-build` start as dashed wireframes on a first visit and
 * are "built" by the agent cursors in BuildIntro. Without the intro (repeat
 * visits, reduced motion, no JavaScript) they simply render as normal.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-6 lg:pt-6">
          <p className="eyebrow" data-build="kicker" data-label="<p>">
            {profile.heroKicker}
          </p>

          <h1
            id="hero-title"
            data-build="title"
            data-label="<h1>"
            className="mt-5 text-[clamp(3.3rem,8.4vw,6.4rem)] leading-[0.95]"
          >
            <span className="sr-only">{profile.heroTitle}</span>
            <span aria-hidden="true">
              {Array.from(profile.heroTitle).map((char, index) => (
                <span
                  key={index}
                  data-ch=""
                  className={char === "." ? "text-signal" : undefined}
                >
                  {char}
                </span>
              ))}
              <span data-caret="" />
            </span>
          </h1>

          <p
            data-build="intro"
            data-label="<p>"
            className="text-muted mt-7 max-w-xl text-lg leading-relaxed sm:text-xl"
          >
            {profile.heroIntro}
          </p>

          <div
            data-build="actions"
            data-label="<nav>"
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="#work" variant="primary">
              See my work
            </ButtonLink>
            <ButtonLink href="https://github.com/Rihaan5126" variant="secondary">
              GitHub
            </ButtonLink>
            {linkedin && (
              <ButtonLink href={linkedin.href} variant="secondary">
                LinkedIn
              </ButtonLink>
            )}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative pb-16 sm:pb-24 lg:pb-28">
            {abyss && (
              <figure
                data-build="shot-a"
                data-label="<img> abyss"
                className="hero-shot relative ml-auto w-[92%] overflow-hidden rounded-2xl border bg-[var(--surface)] shadow-[var(--shadow)]"
              >
                <Image
                  src={abyss.cover.src}
                  alt={abyss.cover.alt}
                  width={abyss.cover.width}
                  height={abyss.cover.height}
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 90vw"
                  preload
                  className="h-auto w-full"
                />
                <figcaption className="text-muted border-t px-4 py-2.5 text-xs">
                  ABYSS Mission Control
                </figcaption>
              </figure>
            )}
            {strata && (
              <figure
                data-build="shot-b"
                data-label="<img> strata"
                className="hero-shot absolute bottom-0 left-0 w-[58%] overflow-hidden rounded-2xl border bg-[var(--surface)] shadow-[var(--shadow)]"
              >
                <Image
                  src={strata.cover.src}
                  alt={strata.cover.alt}
                  width={strata.cover.width}
                  height={strata.cover.height}
                  sizes="(min-width: 1024px) 340px, 55vw"
                  className="h-auto w-full"
                />
                <figcaption className="text-muted border-t px-4 py-2.5 text-xs">
                  Strata, running in the engine
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>

      <BuildIntro />
    </section>
  );
}
