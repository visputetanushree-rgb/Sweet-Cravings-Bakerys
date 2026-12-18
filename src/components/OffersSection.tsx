import {ArrowUpRight} from 'lucide-react';
import {SPECIAL_OFFERS, type SpecialOffer} from '../data/bakeryData';
import {RevealOnScroll} from './RevealOnScroll';
import {SafeImage} from './SafeImage';
import {TiltCard3D} from './TiltCard3D';

interface OffersSectionProps {
  selectedOfferId: string;
  onSelectOffer: (offer: SpecialOffer) => void;
}

export function OffersSection({selectedOfferId, onSelectOffer}: OffersSectionProps) {
  return (
    <section
      id="offers"
      className="relative overflow-hidden bg-gradient-to-br from-[#FDF2F4] via-[#FAF0EC] to-[#F8DFE3]/70 border-b border-[#EED3D8] py-12 sm:py-16 lg:py-24"
    >
      {/* Soft glowing accents & floating real pastry photo cameo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full bg-[#F2C9D0]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-[#FDF9F5]/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 right-14 w-24 h-18 rounded-xl overflow-hidden bg-[#FDF9F5] border-2 border-[#FDF9F5] shadow-[0_14px_30px_-10px_rgba(59,35,26,0.22)] animate-float-slow"
      >
        <SafeImage
          src="/src/assets/images/product_pastel_macarons_1797436707446.jpg"
          alt=""
          fallbackTitle="Macarons"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl mb-8 sm:mb-10 lg:mb-12">
            <p className="text-sm font-medium text-[#8C4E5B] mb-2">
              Seasonal Bakery Pairings · Fictional Promotional Offers
            </p>
            <h2 className="font-serif text-[1.85rem] sm:text-4xl font-semibold text-[#3B231A] text-balance mb-3">
              A Little Sweetness Goes a Long Way.
            </h2>
            <p className="text-[15px] sm:text-base text-[#6B493D] leading-relaxed">
              Thoughtfully bundled pastry boxes and celebration duos available for neighborhood
              pickup. Select any sample offer below to pre-fill your inquiry.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {SPECIAL_OFFERS.map((offer, idx) => {
            const isSelected = selectedOfferId === offer.id;
            return (
              <RevealOnScroll key={offer.id} delayMs={idx * 80} className="flex">
                <TiltCard3D
                  maxTilt={5}
                  className={`flex flex-col justify-between w-full min-w-0 p-5 sm:p-7 rounded-2xl bg-[#FDF9F5]/95 border transition-shadow duration-300 ${
                    isSelected
                      ? 'border-[#3B231A] shadow-[0_20px_44px_-16px_rgba(59,35,26,0.28)]'
                      : 'border-[#E8D0D5] shadow-[0_10px_28px_-14px_rgba(59,35,26,0.14)] hover:shadow-[0_22px_45px_-16px_rgba(59,35,26,0.24)] hover:border-[#D48493]'
                  }`}
                >
                  <article className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] text-[#8C4E5B] font-medium mb-3">
                        <span>{offer.schedule}</span>
                        <span className="tabular-nums shrink-0">{offer.savingsLabel}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3B231A] leading-snug mb-3">
                        {offer.title}
                      </h3>

                      <p className="text-[15px] sm:text-sm text-[#6B493D] leading-relaxed mb-5">
                        {offer.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-2.5 mb-2.5">
                        <span className="font-serif text-2xl font-semibold text-[#3B231A] tabular-nums">
                          {offer.samplePrice}
                        </span>
                        <span className="text-sm text-[#6B493D] line-through tabular-nums">
                          {offer.originalPrice}
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#6B493D] mb-5 leading-relaxed">
                        {offer.terms}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectOffer(offer)}
                        className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A] ${
                          isSelected
                            ? 'bg-[#F8DFE3] text-[#3B231A] border border-[#D48493]'
                            : 'bg-[#3B231A] text-[#FDF9F5] hover:bg-[#4A2C21]'
                        }`}
                      >
                        {isSelected ? 'Selected in Inquiry' : 'Inquire About Offer'}
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                </TiltCard3D>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
