import { nowItems, profile } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { revealDelay } from "@/components/ui/reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeader id="about-title" title="About" />
            <div className="mt-8 space-y-5">
              {profile.aboutBody.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className="reveal text-muted max-w-[62ch] text-lg leading-[1.75]"
                  style={revealDelay(120 + index * 80)}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="reveal bg-surface/60 rounded-2xl border p-6 sm:p-8"
              style={revealDelay(120)}
            >
              <h3 className="flex items-center gap-2.5 font-semibold tracking-tight">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="bg-accent node-pulse absolute inline-flex h-full w-full rounded-full" />
                  <span className="bg-accent relative inline-flex h-2 w-2 rounded-full" />
                </span>
                What I&rsquo;m working on now
              </h3>
              <ul className="mt-5 space-y-5">
                {nowItems.map((item) => (
                  <li key={item.title}>
                    <p className="font-medium tracking-tight">{item.title}</p>
                    <p className="text-muted mt-1 text-[0.95rem] leading-relaxed">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
