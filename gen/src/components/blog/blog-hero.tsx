import { TextReveal } from '@/src/components/animation/text-reveal-animation';

const BlogHero = () => {
  return (
    <section
      className="relative overflow-hidden pt-24 pb-32 lg:pt-32 lg:pb-40"
      data-opai-animate
      data-delay="0.07"
      data-offset="0"
      data-scale="0.95"
    >
      <div className="main-container relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <TextReveal>
            <span className="inline-flex items-center gap-2 mb-6 text-[11px] uppercase tracking-[0.15em] font-system font-normal text-opai-cyan/70">
              Blog
            </span>
          </TextReveal>
          <TextReveal delay={0.1}>
            <h1 className="xl:text-sora-heading-2 lg:text-sora-heading-3 text-sora-heading-4 inline-block font-normal text-white tracking-[-0.02em] leading-[120%]">
              Insights, tips, and trends<br className="hidden lg:block" />
              from MavericksAI
            </h1>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="mx-auto mt-6 mb-10 max-w-lg font-normal text-tagline-2 text-white/50 leading-[160%]">
              At MavericksAI, we share practical insights and helpful tips about legal process and procedures
              around the world.
            </p>
          </TextReveal>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
