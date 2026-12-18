import {ABOUT_PRIMARY_IMAGE, ABOUT_SECONDARY_IMAGE} from '../data/bakeryData';
import {RevealOnScroll} from './RevealOnScroll';
import {SafeImage} from './SafeImage';
import {TiltCard3D} from './TiltCard3D';

const CRAFT_PILLARS = [
  {
    index: '01.',
    title: 'Morning Butter Lamination',
    body: 'Our croissant and pastry dough rests for three days at cool cellar temperatures, folded with cultured creamery butter for crisp, delicate honeycomb layers.',
  },
  {
    index: '02.',
    title: 'Single-Origin Belgian Cocoa',
    body: 'Every truffle cake, brownie batch, and ganache glaze uses 70% dark chocolate tempered in-house for balanced bitterness and lingering depth.',
  },
  {
    index: '03.',
    title: 'Seasonal Botanicals & Fruit',
    body: 'From Damascus rosewater cream to ripe orchard berries, our pastel frostings and compotes take their color and aroma from real ingredients.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F0E7] border-b border-[#E8D9CA] py-14 sm:py-18 lg:py-24"
    >
      {/* Floating soft decorative backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-[#F8DFE3]/60 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Layered 3D Image Composition */}
          <RevealOnScroll className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative perspective-1000 pt-2 pb-10 sm:pb-12 px-1 sm:px-3">
              {/* Floating real croissant photo accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 left-5 z-20 w-20 h-16 rounded-xl overflow-hidden bg-[#FDF9F5] border-2 border-[#FDF9F5] shadow-[0_16px_32px_-10px_rgba(59,35,26,0.28)] animate-float-slow"
              >
                <SafeImage
                  src="/src/assets/images/product_butter_croissant_1797436706404.jpg"
                  alt=""
                  fallbackTitle="Croissant"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Primary Depth Card */}
              <TiltCard3D maxTilt={5} className="rounded-2xl">
                <div className="relative rounded-2xl overflow-hidden border border-[#E0CFC0] bg-[#FDF9F5] shadow-[0_24px_50px_-20px_rgba(59,35,26,0.28)] aspect-[4/3]">
                  <SafeImage
                    src={ABOUT_PRIMARY_IMAGE}
                    alt="Handcrafted strawberry rosewater tartlet on travertine plate at Sweet Cravings"
                    fallbackTitle="Artisan Patisserie Craft"
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#26150F]/70 via-[#26150F]/20 to-transparent" />
                  <p className="absolute bottom-3.5 left-4 text-xs sm:text-sm font-medium text-[#FDF9F5]">
                    Small-batch tarts &amp; pastries · Baked at dawn
                  </p>
                </div>
              </TiltCard3D>

              {/* Secondary Overlapping 3D Layer */}
              <div className="relative sm:absolute sm:-bottom-2 sm:right-2 mt-4 sm:mt-0 sm:w-[54%] z-20">
                <TiltCard3D maxTilt={6} className="rounded-xl">
                  <div className="rounded-xl overflow-hidden border-2 border-[#FDF9F5] bg-[#FDF9F5] shadow-[0_20px_40px_-14px_rgba(59,35,26,0.32)]">
                    <div className="aspect-[16/10] overflow-hidden">
                      <SafeImage
                        src={ABOUT_SECONDARY_IMAGE}
                        alt="Pastel pink, vanilla bean, and chocolate ganache macarons at Sweet Cravings"
                        fallbackTitle="Handmade Macarons"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-4 py-2.5 bg-[#FDF9F5]/95 flex items-center justify-between gap-2 text-xs text-[#3B231A]">
                      <span className="font-medium">Rosewater &amp; Cocoa</span>
                      <span className="text-[#8C4E5B] tabular-nums">Since 2019</span>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            </div>
          </RevealOnScroll>

          {/* Storytelling & Craft Pillars */}
          <RevealOnScroll delayMs={100} className="lg:col-span-6 order-1 lg:order-2">
            <div>
              <p className="text-sm font-medium text-[#8C4E5B] mb-2.5">
                Our Bakery Story
              </p>
              <h2 className="font-serif text-[1.85rem] sm:text-4xl font-semibold text-[#3B231A] leading-tight text-balance mb-4 sm:mb-5">
                Made With Love, Baked With Passion.
              </h2>
              <p className="text-base leading-relaxed text-[#6B493D] mb-4">
                Founded on Rosewater Lane, Sweet Cravings is a warm neighborhood patisserie built
                around a single stone deck oven and classic French baking rituals. Every morning
                before sunrise, our bakers laminate cultured butter doughs, temper Belgian dark
                chocolate, and whip delicate berry buttercreams by hand.
              </p>
              <p className="text-base leading-relaxed text-[#6B493D] mb-6">
                We bake in small trays throughout the day rather than holding inventory overnight,
                so every celebration cake, cupcake swirl, and croissant reaches your table at peak
                warmth and texture.
              </p>

              <div className="divide-y divide-[#E0CFC0] border-t border-b border-[#E0CFC0]">
                {CRAFT_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-4 sm:py-5">
                    <div className="flex items-baseline gap-2.5 mb-1">
                      <span className="font-serif text-base font-semibold text-[#8C4E5B] tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#3B231A]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#6B493D]">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
