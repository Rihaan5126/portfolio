import { profile } from "@/lib/data";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { revealDelay } from "@/components/ui/reveal";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <>
      {/* The shoreline: sand meets the ocean band (see .ocean in globals.css). */}
      <div aria-hidden="true" className="mt-10 h-10 sm:mt-16 sm:h-16">
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <path
            d="M0 34 C 180 10, 360 10, 540 30 S 900 56, 1080 34 S 1320 8, 1440 26 V64 H0 Z"
            fill="#00698f"
          />
          <path
            d="M0 34 C 180 10, 360 10, 540 30 S 900 56, 1080 34 S 1320 8, 1440 26"
            fill="none"
            stroke="#e9fbf8"
            strokeOpacity="0.7"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="ocean relative isolate -mt-px overflow-hidden py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2
                id="contact-title"
                className="reveal text-[clamp(2.5rem,5.6vw,4.3rem)] leading-[1.02] text-balance"
                style={revealDelay(80)}
              >
                {profile.contactHeading}
              </h2>
              <p
                className="reveal text-muted mt-6 max-w-md text-lg leading-relaxed"
                style={revealDelay(160)}
              >
                {profile.contactBody}
              </p>

              <div className="reveal mt-8" style={revealDelay(220)}>
                <p className="text-muted text-sm font-medium">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-cyan mt-2 inline-block text-xl font-semibold tracking-tight break-all underline decoration-[var(--border-strong)] underline-offset-[6px] transition-colors sm:text-2xl"
                >
                  {profile.email}
                </a>
                <SocialLinks className="mt-6" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                className="reveal bg-surface/70 relative rounded-[2rem] border p-6 shadow-[var(--shadow)] sm:p-9"
                style={revealDelay(120)}
              >
                <ContactForm fallbackEmail={profile.email} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
