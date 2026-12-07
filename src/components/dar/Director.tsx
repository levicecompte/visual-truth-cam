import directorPortrait from "@/assets/hotel-director.jpg";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export function Director() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden bg-noir px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-24">
        <Reveal>
          <div className="frame-braid mx-auto max-w-[390px]">
            <div className="border border-[#d9bd79]/70 bg-noir p-1.5 shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]">
              <img
                src={directorPortrait}
                alt={t.director.imageAlt}
                width={900}
                height={1800}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-[center_54%]"
              />
            </div>
          </div>
        </Reveal>

        <div className="text-center lg:text-left">
          <Reveal>
            <p className="eyebrow">{t.director.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.05] text-offwhite">
              {t.director.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="rule-copper mx-auto my-8 w-28 lg:mx-0" />
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mx-auto max-w-xl font-sans text-sm leading-[2] text-pierre/70 lg:mx-0">
              {t.director.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
