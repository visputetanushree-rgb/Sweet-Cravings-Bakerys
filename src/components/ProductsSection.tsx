import {useEffect, useState} from 'react';
import {Check, Plus, X} from 'lucide-react';
import {
  BAKERY_PRODUCTS,
  type BakeryProduct,
  type ProductCategory,
} from '../data/bakeryData';
import {RevealOnScroll} from './RevealOnScroll';
import {SafeImage} from './SafeImage';
import {TiltCard3D} from './TiltCard3D';

interface ProductsSectionProps {
  selectedProductIds: string[];
  onToggleProduct: (productId: string) => void;
}

type FilterOption = 'All' | ProductCategory;

export function ProductsSection({selectedProductIds, onToggleProduct}: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');
  const [detailProduct, setDetailProduct] = useState<BakeryProduct | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDetailProduct(null);
      }
    };
    if (detailProduct) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detailProduct]);

  const filteredProducts =
    activeCategory === 'All'
      ? BAKERY_PRODUCTS
      : BAKERY_PRODUCTS.filter((item) => item.category === activeCategory);

  const filterTabs: FilterOption[] = ['All', 'Cakes & Cupcakes', 'Pastries & Tarts'];

  return (
    <section id="menu" className="bg-[#FDF9F5] border-b border-[#E8D9CA] py-12 sm:py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Tabs */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 lg:mb-12">
            <div>
              <p className="text-sm font-medium text-[#8C4E5B] mb-2">
                Daily Showcase Menu
              </p>
              <h2 className="font-serif text-[1.85rem] sm:text-4xl font-semibold text-[#3B231A] text-balance">
                Six Signature Creations
              </h2>
              <p className="text-[15px] sm:text-base text-[#6B493D] mt-2 max-w-xl leading-relaxed">
                Explore our signature cakes, cupcakes, brownies, and pastries. Hover on desktop or
                tap any card to inspect ingredients and add items to your inquiry.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter bakery menu by category"
              className="flex flex-wrap sm:inline-flex items-center gap-1.5 p-1.5 bg-[#F8F0E7] border border-[#E8D9CA] rounded-xl w-full sm:w-auto"
            >
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab)}
                    className={`flex-1 sm:flex-initial min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B231A] ${
                      isActive
                        ? 'bg-[#3B231A] text-[#FDF9F5] shadow-sm'
                        : 'text-[#6B493D] hover:text-[#3B231A] hover:bg-[#EFE2D4]/60'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* 3-Column Interactive 3D Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product, index) => {
            const isSelected = selectedProductIds.includes(product.id);
            return (
              <RevealOnScroll key={product.id} delayMs={(index % 3) * 70} className="flex">
                <TiltCard3D
                  maxTilt={6}
                  className="flex flex-col w-full min-w-0 bg-[#FDF9F5] border border-[#E8D9CA] rounded-2xl overflow-hidden shadow-[0_6px_20px_-10px_rgba(59,35,26,0.12)] hover:shadow-[0_22px_45px_-16px_rgba(59,35,26,0.26)] transition-shadow duration-300 active:scale-[0.99]"
                >
                  <article className="flex flex-col flex-1 min-w-0">
                    {/* 4:3 Image Frame */}
                    <button
                      type="button"
                      onClick={() => setDetailProduct(product)}
                      aria-label={`View details for ${product.name}`}
                      className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F8F0E7] border-b border-[#E8D9CA] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3B231A]"
                    >
                      <SafeImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </button>

                    {/* Card Body */}
                    <div className="flex flex-col flex-1 p-5 sm:p-6 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-[13px] text-[#6B493D] mb-2">
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.portion}</span>
                      </div>

                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <h3 className="font-serif text-xl font-semibold text-[#3B231A] leading-snug min-w-0">
                          {product.name}
                        </h3>
                        <span className="text-base sm:text-[17px] font-semibold text-[#3B231A] tabular-nums whitespace-nowrap shrink-0">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-[15px] sm:text-sm text-[#6B493D] leading-relaxed mb-5 flex-1">
                        {product.description}
                      </p>

                      {/* Action Row */}
                      <div className="pt-3.5 border-t border-[#EFE2D4] flex flex-wrap items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => setDetailProduct(product)}
                          className="inline-flex items-center min-h-[44px] px-1 text-sm font-medium text-[#6B493D] hover:text-[#3B231A] underline underline-offset-4 decoration-[#D48493] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B231A] rounded"
                        >
                          View Details
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleProduct(product.id)}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A] ${
                            isSelected
                              ? 'bg-[#F8DFE3] text-[#3B231A] border border-[#D48493]'
                              : 'bg-[#3B231A] text-[#FDF9F5] hover:bg-[#4A2C21]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-4 h-4" />
                              In Inquiry
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              Add to Inquiry
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      {detailProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26150F]/65 backdrop-blur-xs"
          onClick={() => setDetailProduct(null)}
        >
          <div
            className="bg-[#FDF9F5] border border-[#E8D9CA] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#F8F0E7] border-b border-[#E8D9CA]">
              <SafeImage
                src={detailProduct.imageUrl}
                alt={detailProduct.imageAlt}
                fallbackTitle={detailProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close product details"
                onClick={() => setDetailProduct(null)}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-[#FDF9F5]/95 text-[#3B231A] flex items-center justify-center hover:bg-[#F8DFE3] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-[#6B493D] mb-2">
                <span>{detailProduct.category}</span>
                <span aria-hidden="true">·</span>
                <span>{detailProduct.portion}</span>
                <span aria-hidden="true">·</span>
                <span>{detailProduct.availability}</span>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h3 id="product-modal-title" className="font-serif text-xl sm:text-2xl font-semibold text-[#3B231A]">
                  {detailProduct.name}
                </h3>
                <span className="text-lg font-semibold text-[#3B231A] tabular-nums shrink-0">
                  ${detailProduct.price.toFixed(2)}
                </span>
              </div>

              <p className="text-[15px] sm:text-base text-[#6B493D] leading-relaxed mb-5">
                {detailProduct.description}
              </p>

              <div className="mb-6">
                <p className="text-xs sm:text-sm font-semibold text-[#3B231A] mb-1.5">Key Ingredients</p>
                <p className="text-sm text-[#6B493D] leading-relaxed">
                  {detailProduct.ingredients.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3 pt-4 border-t border-[#E8D9CA]">
                <button
                  type="button"
                  onClick={() => setDetailProduct(null)}
                  className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#6B493D] hover:text-[#3B231A] rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleProduct(detailProduct.id);
                    setDetailProduct(null);
                  }}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#FDF9F5] bg-[#3B231A] hover:bg-[#4A2C21] rounded-lg transition-colors cursor-pointer"
                >
                  {selectedProductIds.includes(detailProduct.id)
                    ? 'Remove from Inquiry'
                    : 'Add to Order Inquiry'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
