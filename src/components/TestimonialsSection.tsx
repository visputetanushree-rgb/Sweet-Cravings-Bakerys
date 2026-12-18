import {Star} from 'lucide-react';
import {SAMPLE_TESTIMONIALS} from '../data/bakeryData';
import {RevealOnScroll} from './RevealOnScroll';
import {TiltCard3D} from './TiltCard3D';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#F8F0E7] border-b border-[#E8D9CA] py-12 sm:py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 lg:mb-12">
            <div>
              <p className="text-sm font-medium text-[#8C4E5B] mb-2">
                Fictional Sample Customer Reviews · Demo Content
              </p>
              <h2 className="font-serif text-[1.85rem] sm:text-4xl font-semibold text-[#3B231A] text-balance">
                Guest Notes from Our Tables
              </h2>
            </div>
            <p className="text-sm text-[#6B493D] max-w-sm leading-relaxed">
              Note: All names and quotes below are fictional sample testimonials created for
              portfolio demonstration.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {SAMPLE_TESTIMONIALS.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 80} className="flex">
              <TiltCard3D
                maxTilt={4}
                className="flex flex-col justify-between w-full p-5 sm:p-7 rounded-2xl bg-[#FDF9F5] border border-[#E8D9CA] shadow-[0_8px_22px_-12px_rgba(59,35,26,0.12)] hover:shadow-[0_20px_42px_-16px_rgba(59,35,26,0.22)] transition-shadow duration-300"
              >
                <figure className="flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <p className="text-xs sm:text-[13px] font-medium text-[#8C4E5B]">
                        {item.context}
                      </p>
                      <div
                        className="flex items-center gap-0.5 text-[#C78D4E] shrink-0"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({length: item.rating}).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-[#C78D4E] text-[#C78D4E]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <blockquote className="text-[15px] sm:text-base text-[#3B231A] leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#EFE2D4]">
                    <p className="font-serif text-base font-semibold text-[#3B231A]">{item.name}</p>
                    <p className="text-xs sm:text-[13px] text-[#6B493D] mt-0.5">{item.occasion}</p>
                  </figcaption>
                </figure>
              </TiltCard3D>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
