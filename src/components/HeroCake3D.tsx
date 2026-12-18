import {useEffect, useRef, useState, type PointerEvent} from 'react';
import {SafeImage} from './SafeImage';

interface HeroCake3DProps {
  scrollParallaxY?: number;
}

interface CakeShowcaseItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  accentImageUrl: string;
  accentImageAlt: string;
  accentCaption: string;
}

const CAKE_SHOWCASE_ITEMS: CakeShowcaseItem[] = [
  {
    id: 'truffle-cake',
    label: 'Truffle Cake',
    title: 'Chocolate Truffle Cake',
    subtitle: '70% Belgian ganache · Fresh raspberries',
    imageUrl: '/src/assets/images/product_chocolate_cake_1797436704944.jpg',
    imageAlt:
      'Chocolate Truffle Cake topped with dark chocolate curls and fresh raspberries on a cream stoneware pedestal',
    accentImageUrl: '/src/assets/images/product_blush_cupcakes_1797436707676.jpg',
    accentImageAlt: 'Strawberry swirl cupcakes with pastel pink Swiss meringue buttercream',
    accentCaption: 'Strawberry Cupcake',
  },
  {
    id: 'strawberry-cupcakes',
    label: 'Berry Cupcakes',
    title: 'Strawberry Swirl Cupcakes',
    subtitle: 'Pastel buttercream · Dark cocoa curls',
    imageUrl: '/src/assets/images/product_blush_cupcakes_1797436707676.jpg',
    imageAlt:
      'Three gourmet Strawberry Cupcakes piped high with pastel pink buttercream and chocolate shavings on marble',
    accentImageUrl: '/src/assets/images/product_pastel_macarons_1797436707446.jpg',
    accentImageAlt: 'Assorted pastel pink, vanilla cream, and dark cocoa French macarons',
    accentCaption: 'French Macarons',
  },
  {
    id: 'rosewater-tart',
    label: 'Rosewater Tart',
    title: 'Strawberry Rosewater Tartlet',
    subtitle: 'Almond pastry crust · Diplomat cream',
    imageUrl: '/src/assets/images/product_strawberry_tart_1797436707574.jpg',
    imageAlt:
      'Artisan strawberry rosewater tartlet with piped blush cream and glazed berries on a cream plate',
    accentImageUrl: '/src/assets/images/product_chocolate_cake_1797436704944.jpg',
    accentImageAlt: 'Three-layer Belgian chocolate truffle cake with berries',
    accentCaption: 'Truffle Cake',
  },
];

export function HeroCake3D({scrollParallaxY = 0}: HeroCake3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Smoothed 3D tilt state via rAF damping
  const targetTiltRef = useRef({rx: 2, ry: -4, gx: 45, gy: 35, hover: false});
  const currentTiltRef = useRef({rx: 2, ry: -4, gx: 45, gy: 35});
  const dragOriginRef = useRef({x: 0, y: 0, baseRx: 2, baseRy: -4});

  const [renderTilt, setRenderTilt] = useState({rx: 2, ry: -4, gx: 45, gy: 35});

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReducedMotion) {
      setRenderTilt({rx: 0, ry: 0, gx: 50, gy: 40});
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      const target = targetTiltRef.current;
      const current = currentTiltRef.current;

      // Subtle continuous figure-8 3D float sway when idle
      const idleRx = target.hover ? 0 : Math.sin(elapsed * 0.9) * 2.4;
      const idleRy = target.hover ? 0 : Math.cos(elapsed * 0.7) * 3.8;

      const destRx = target.rx + idleRx;
      const destRy = target.ry + idleRy;

      current.rx += (destRx - current.rx) * 0.1;
      current.ry += (destRy - current.ry) * 0.1;
      current.gx += (target.gx - current.gx) * 0.12;
      current.gy += (target.gy - current.gy) * 0.12;

      setRenderTilt({
        rx: current.rx,
        ry: current.ry,
        gx: current.gx,
        gy: current.gy,
      });

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    setIsDragging(true);
    dragOriginRef.current = {
      x: e.clientX,
      y: e.clientY,
      baseRx: targetTiltRef.current.rx,
      baseRy: targetTiltRef.current.ry,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReducedMotion) return;

    if (isDragging) {
      const dx = e.clientX - dragOriginRef.current.x;
      const dy = e.clientY - dragOriginRef.current.y;
      targetTiltRef.current = {
        rx: Math.max(-12, Math.min(12, dragOriginRef.current.baseRx - dy * 0.08)),
        ry: Math.max(-16, Math.min(16, dragOriginRef.current.baseRy + dx * 0.1)),
        gx: 50 + Math.max(-25, Math.min(25, dx * 0.15)),
        gy: 45 + Math.max(-20, Math.min(20, dy * 0.12)),
        hover: true,
      };
      return;
    }

    if (e.pointerType !== 'mouse') return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    targetTiltRef.current = {
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
      hover: true,
    };
  };

  const handlePointerEnd = () => {
    setIsDragging(false);
    targetTiltRef.current = {
      rx: 2,
      ry: -4,
      gx: 45,
      gy: 35,
      hover: false,
    };
  };

  const activeItem = CAKE_SHOWCASE_ITEMS[activeIndex] ?? CAKE_SHOWCASE_ITEMS[0];

  return (
    <div
      style={{transform: `translate3d(0, ${scrollParallaxY.toFixed(1)}px, 0)`}}
      className="relative w-full rounded-2xl border border-[#E8D9CA] bg-[radial-gradient(circle_at_50%_40%,#FFF9F4_0%,#F8E7EA_58%,#EFE2D4_100%)] p-4 sm:p-6 shadow-[0_24px_60px_-24px_rgba(59,35,26,0.22)] will-change-transform overflow-hidden"
    >
      {/* Ambient studio cream & pastel pink depth glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-12 w-64 h-64 rounded-full bg-[#F2C9D0]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-12 w-64 h-64 rounded-full bg-[#FDF9F5]/85 blur-2xl"
      />

      {/* Interactive 3D Perspective Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        style={{touchAction: 'pan-y'}}
        aria-label={`Interactive 3D showcase of ${activeItem.title} — move pointer or drag horizontally to tilt`}
        className="relative perspective-1000 w-full select-none cursor-grab active:cursor-grabbing py-2 sm:py-3"
      >
        <div
          style={{
            transform: `rotateX(${renderTilt.rx.toFixed(2)}deg) rotateY(${renderTilt.ry.toFixed(2)}deg)`,
            transformStyle: 'preserve-3d',
          }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          {/* Grounded 3D Studio Contact Shadow */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${(-renderTilt.ry * 0.9).toFixed(1)}px, ${(14 + renderTilt.rx * 0.5).toFixed(1)}px, -28px) scale(0.92)`,
            }}
            className="pointer-events-none absolute inset-x-6 bottom-0 h-10 rounded-full bg-[#3B231A]/25 blur-xl"
          />

          {/* Primary 3D Real Cake Photograph Frame */}
          <div
            style={{transform: 'translateZ(18px)'}}
            className="relative rounded-2xl overflow-hidden border-2 border-[#FDF9F5] bg-[#EFE2D4] shadow-[0_28px_56px_-18px_rgba(38,21,15,0.38)] aspect-[4/3]"
          >
            <SafeImage
              key={activeItem.id}
              src={activeItem.imageUrl}
              alt={activeItem.imageAlt}
              fallbackTitle={activeItem.title}
              className="w-full h-full object-cover animate-fade-up"
            />

            {/* Measured bottom contrast scrim for readable caption */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#26150F]/80 via-[#26150F]/30 to-transparent" />

            {/* Dynamic 3D Specular Studio Light Sheen */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${renderTilt.gx.toFixed(1)}% ${renderTilt.gy.toFixed(1)}%, rgba(255,249,244,0.28) 0%, rgba(248,223,227,0.08) 38%, transparent 72%)`,
              }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-[#F8DFE3]">{activeItem.subtitle}</p>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#FDF9F5] leading-snug">
                  {activeItem.title}
                </p>
              </div>
              <span className="hidden sm:inline-block text-xs text-[#F8F0E7]/90 whitespace-nowrap shrink-0">
                Drag to tilt
              </span>
            </div>
          </div>

          {/* Floating Secondary 3D Pastry Card (Foreground Depth Layer) */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${(renderTilt.ry * 0.85).toFixed(1)}px, ${(renderTilt.rx * -0.6).toFixed(1)}px, 56px)`,
            }}
            className="hidden sm:block pointer-events-none absolute -top-2 right-2 w-36 md:w-40 rounded-xl overflow-hidden border-2 border-[#FDF9F5] bg-[#FDF9F5] shadow-[0_20px_38px_-12px_rgba(38,21,15,0.38)]"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#F8F0E7]">
              <SafeImage
                src={activeItem.accentImageUrl}
                alt={activeItem.accentImageAlt}
                fallbackTitle={activeItem.accentCaption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-2.5 py-1.5 bg-[#FDF9F5]/95 text-xs font-medium text-[#3B231A] truncate">
              {activeItem.accentCaption}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Real Cake 3D Visual Switcher */}
      <div
        role="tablist"
        aria-label="Choose featured real cake in 3D showcase"
        className="relative mt-3 sm:mt-4 grid grid-cols-3 gap-1.5 p-1.5 rounded-xl bg-[#FDF9F5]/90 border border-[#E8D9CA]"
      >
        {CAKE_SHOWCASE_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[44px] px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B231A] ${
                isActive
                  ? 'bg-[#3B231A] text-[#FDF9F5] shadow-sm'
                  : 'text-[#6B493D] hover:text-[#3B231A] hover:bg-[#F8DFE3]/55'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
