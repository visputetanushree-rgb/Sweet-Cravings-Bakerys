import {useEffect, useState, type FormEvent} from 'react';
import {AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, X} from 'lucide-react';
import {BAKERY_PRODUCTS, BUSINESS_INFO, SPECIAL_OFFERS} from '../data/bakeryData';
import {RevealOnScroll} from './RevealOnScroll';

interface ContactSectionProps {
  selectedProductIds: string[];
  onRemoveProduct: (productId: string) => void;
  selectedOfferId: string;
  onClearOffer: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  productChoice: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function validateField(field: keyof FormValues, value: string): string {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters long.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address (for example, name@domain.com).';
      }
      return '';
    case 'phone':
      if (!trimmed) return '';
      if (!/^[+\d\s().-]{7,20}$/.test(trimmed) || (trimmed.match(/\d/g)?.length ?? 0) < 7) {
        return 'If providing a phone number, please include at least 7 digits.';
      }
      return '';
    case 'productChoice':
      if (!trimmed) return 'Please select a bakery product or inquiry topic.';
      return '';
    case 'message':
      if (!trimmed) return 'Please write a short note about your inquiry.';
      if (trimmed.length < 12) {
        return 'Please include at least 12 characters so we understand your request.';
      }
      return '';
    default:
      return '';
  }
}

export function ContactSection({
  selectedProductIds,
  onRemoveProduct,
  selectedOfferId,
  onClearOffer,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    productChoice: BAKERY_PRODUCTS[0]?.name ?? 'Chocolate Truffle Cake',
    message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPreview, setValidatedPreview] = useState<FormValues | null>(null);
  const [submitAttemptedWithError, setSubmitAttemptedWithError] = useState(false);

  const selectedProducts = BAKERY_PRODUCTS.filter((p) => selectedProductIds.includes(p.id));
  const selectedOffer = SPECIAL_OFFERS.find((o) => o.id === selectedOfferId) ?? null;
  const sampleSubtotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    if (selectedOffer) {
      setValues((prev) => ({
        ...prev,
        productChoice: `Special Offer: ${selectedOffer.title}`,
      }));
      setValidatedPreview(null);
    }
  }, [selectedOffer]);

  useEffect(() => {
    if (!selectedOffer && selectedProducts.length > 0) {
      setValues((prev) => ({
        ...prev,
        productChoice: selectedProducts[0].name,
      }));
    }
  }, [selectedProducts, selectedOffer]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (touched[field]) {
      const errorMsg = validateField(field, value);
      setErrors((prev) => {
        const updated = {...prev, [field]: errorMsg || undefined};
        if (Object.values(updated).every((v) => !v)) {
          setSubmitAttemptedWithError(false);
        }
        return updated;
      });
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({...prev, [field]: true}));
    const errorMsg = validateField(field, values[field]);
    setErrors((prev) => ({...prev, [field]: errorMsg || undefined}));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields: (keyof FormValues)[] = ['name', 'email', 'phone', 'productChoice', 'message'];
    const nextErrors: FormErrors = {};
    const allTouched: Partial<Record<keyof FormValues, boolean>> = {};

    fields.forEach((field) => {
      allTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    });

    setTouched(allTouched);
    setErrors(nextErrors);

    const firstInvalidField = fields.find((field) => Boolean(nextErrors[field]));
    if (firstInvalidField) {
      setSubmitAttemptedWithError(true);
      const inputEl = document.getElementById(`contact-${firstInvalidField}`);
      inputEl?.focus();
      return;
    }

    setSubmitAttemptedWithError(false);
    setValidatedPreview({...values});
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      phone: '',
      productChoice: BAKERY_PRODUCTS[0]?.name ?? 'Chocolate Truffle Cake',
      message: '',
    });
    setTouched({});
    setErrors({});
    setSubmitAttemptedWithError(false);
    setValidatedPreview(null);
  };

  const productOptions = [
    ...BAKERY_PRODUCTS.map((p) => p.name),
    'Custom Celebration Cake',
    'General Bakery Inquiry',
    ...SPECIAL_OFFERS.map((o) => `Special Offer: ${o.title}`),
  ];

  return (
    <section id="contact" className="bg-[#FDF9F5] py-12 sm:py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Bakery Contact Information */}
          <RevealOnScroll className="lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#8C4E5B] mb-2">
                Visit or Write to Us
              </p>
              <h2 className="font-serif text-[1.85rem] sm:text-4xl font-semibold text-[#3B231A] text-balance mb-4">
                Bakery Hours &amp; Order Inquiries
              </h2>
              <p className="text-[15px] sm:text-base text-[#6B493D] leading-relaxed mb-7 sm:mb-8">
                Stop by our Rosewater Lane counter for morning pastries, or use this interactive
                front-end inquiry form to preview a custom cake or pastry box request.
              </p>

              <div className="space-y-4 sm:space-y-5 border-t border-[#E8D9CA] pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#8C4E5B] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-[#3B231A]">Bakery Address</p>
                    <p className="text-sm sm:text-[15px] text-[#6B493D] mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#8C4E5B] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-[#3B231A]">Opening Hours</p>
                    <ul className="mt-1 space-y-1 text-sm sm:text-[15px] text-[#6B493D]">
                      {BUSINESS_INFO.hours.map((entry) => (
                        <li key={entry.days} className="flex flex-wrap gap-x-2">
                          <span className="font-medium text-[#3B231A]">{entry.days}:</span>
                          <span>{entry.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#8C4E5B] shrink-0 mt-2.5" />
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-[#3B231A]">Phone</p>
                    <a
                      href={`tel:${BUSINESS_INFO.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center min-h-[44px] text-sm sm:text-[15px] text-[#6B493D] hover:text-[#3B231A] underline underline-offset-4 decoration-[#D48493]"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#8C4E5B] shrink-0 mt-2.5" />
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-[#3B231A]">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="inline-flex items-center min-h-[44px] text-sm sm:text-[15px] text-[#6B493D] hover:text-[#3B231A] underline underline-offset-4 decoration-[#D48493] break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Validated Inquiry Form Panel */}
          <RevealOnScroll delayMs={100} className="lg:col-span-7 min-w-0">
            <div className="bg-[#F8F0E7] border border-[#E8D9CA] rounded-2xl p-5 sm:p-8 shadow-[0_14px_36px_-18px_rgba(59,35,26,0.18)]">
              {/* Selected Items / Offer Summary */}
              {(selectedProducts.length > 0 || selectedOffer) && (
                <div className="mb-6 pb-5 border-b border-[#E0CFC0]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className="text-sm sm:text-base font-semibold text-[#3B231A]">
                      Selected Items in Your Inquiry
                    </p>
                    {selectedProducts.length > 0 && (
                      <span className="text-xs sm:text-sm font-medium text-[#6B493D] tabular-nums">
                        Sample Estimate: ${sampleSubtotal.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {selectedOffer && (
                    <div className="flex items-center justify-between gap-2 pl-3.5 pr-1 py-1 mb-2 rounded-lg bg-[#FDF2F4] border border-[#E8D0D5] text-sm">
                      <span className="text-[#3B231A] font-medium min-w-0">
                        Offer: {selectedOffer.title} ({selectedOffer.samplePrice})
                      </span>
                      <button
                        type="button"
                        onClick={onClearOffer}
                        aria-label={`Remove ${selectedOffer.title}`}
                        className="text-[#6B493D] hover:text-[#3B231A] w-11 h-11 flex items-center justify-center shrink-0 rounded-lg cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {selectedProducts.length > 0 && (
                    <ul className="space-y-1.5">
                      {selectedProducts.map((product) => (
                        <li
                          key={product.id}
                          className="flex items-center justify-between gap-2 pl-3.5 pr-1 py-1 rounded-lg bg-[#FDF9F5] border border-[#E8D9CA] text-sm"
                        >
                          <span className="text-[#3B231A] min-w-0">
                            {product.name}{' '}
                            <span className="text-[#6B493D] tabular-nums">
                              (${product.price.toFixed(2)})
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveProduct(product.id)}
                            aria-label={`Remove ${product.name} from inquiry`}
                            className="text-[#6B493D] hover:text-[#3B231A] w-11 h-11 flex items-center justify-center shrink-0 rounded-lg cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {validatedPreview ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-[#FDF9F5] border border-[#D48493] rounded-xl p-5 sm:p-6 animate-fade-up"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <CheckCircle2 className="w-6 h-6 text-[#3B231A] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-[#8C4E5B] mb-1">
                        Demo Validation Succeeded · Preview Only
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3B231A]">
                        Thank you — your inquiry preview is ready
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#6B493D] mt-1.5 leading-relaxed">
                        All required fields passed validation. Because this is a front-end showcase
                        website, no real order or message was sent to Sweet Cravings.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#EFE2D4] border-t border-b border-[#EFE2D4] text-sm sm:text-[15px] my-5">
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#6B493D] shrink-0">Customer Name</dt>
                      <dd className="font-medium text-[#3B231A] sm:text-right break-words">
                        {validatedPreview.name}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#6B493D] shrink-0">Email</dt>
                      <dd className="font-medium text-[#3B231A] sm:text-right break-all">
                        {validatedPreview.email}
                      </dd>
                    </div>
                    {validatedPreview.phone.trim() && (
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-[#6B493D] shrink-0">Phone</dt>
                        <dd className="font-medium text-[#3B231A] sm:text-right tabular-nums">
                          {validatedPreview.phone}
                        </dd>
                      </div>
                    )}
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#6B493D] shrink-0">Product / Selection</dt>
                      <dd className="font-medium text-[#3B231A] sm:text-right break-words">
                        {validatedPreview.productChoice}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-[#6B493D] mb-1">Message</dt>
                      <dd className="text-[#3B231A] leading-relaxed break-words">
                        {validatedPreview.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setValidatedPreview(null)}
                      className="min-h-[46px] px-5 py-2.5 text-sm font-medium text-[#FDF9F5] bg-[#3B231A] hover:bg-[#4A2C21] rounded-lg transition-colors cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[46px] px-5 py-2.5 text-sm font-medium text-[#3B231A] bg-[#F8DFE3] hover:bg-[#F2C9D0] rounded-lg transition-colors cursor-pointer"
                    >
                      Start New Preview
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3B231A]">
                      Send an Order or Bakery Inquiry
                    </h3>
                    <p className="text-sm text-[#6B493D] mt-1 leading-relaxed">
                      Front-end demo form with instant validation. Fields marked with{' '}
                      <span className="text-[#8C4E5B] font-medium">*</span> are required; no real
                      order is submitted.
                    </p>
                  </div>

                  {submitAttemptedWithError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FDF2F4] border border-[#A63A4B] text-sm text-[#992B3D]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Please check the highlighted required fields below before previewing your
                        inquiry.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#3B231A] mb-1.5"
                      >
                        Customer Name <span className="text-[#8C4E5B]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Clara Henderson"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-[#FDF9F5] text-[#3B231A] placeholder:text-[#9A7D72] border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D48493]/45 focus:-translate-y-0.5 ${
                          errors.name ? 'border-[#A63A4B]' : 'border-[#D9C5B2] focus:border-[#3B231A]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#992B3D]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#3B231A] mb-1.5"
                      >
                        Email Address <span className="text-[#8C4E5B]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="clara@example.com"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-[#FDF9F5] text-[#3B231A] placeholder:text-[#9A7D72] border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D48493]/45 focus:-translate-y-0.5 ${
                          errors.email ? 'border-[#A63A4B]' : 'border-[#D9C5B2] focus:border-[#3B231A]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#992B3D]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#3B231A] mb-1.5"
                      >
                        Phone Number <span className="text-xs font-normal text-[#6B493D]">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        onBlur={() => handleBlur('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        placeholder="(503) 555-0148"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-[#FDF9F5] text-[#3B231A] placeholder:text-[#9A7D72] border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D48493]/45 focus:-translate-y-0.5 ${
                          errors.phone ? 'border-[#A63A4B]' : 'border-[#D9C5B2] focus:border-[#3B231A]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#992B3D]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-productChoice"
                        className="block text-sm font-medium text-[#3B231A] mb-1.5"
                      >
                        Product Selection <span className="text-[#8C4E5B]">*</span>
                      </label>
                      <select
                        id="contact-productChoice"
                        name="productChoice"
                        required
                        value={values.productChoice}
                        onChange={(e) => handleChange('productChoice', e.target.value)}
                        onBlur={() => handleBlur('productChoice')}
                        aria-invalid={Boolean(errors.productChoice)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-[#FDF9F5] text-[#3B231A] border border-[#D9C5B2] focus:border-[#3B231A] focus:outline-none focus:ring-2 focus:ring-[#D48493]/45 transition-all duration-150"
                      >
                        {productOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#3B231A] mb-1.5"
                    >
                      Message or Pickup Details <span className="text-[#8C4E5B]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share your preferred pickup day, guest count, or dietary questions..."
                      className={`w-full px-3.5 py-3 text-base sm:text-sm rounded-lg bg-[#FDF9F5] text-[#3B231A] placeholder:text-[#9A7D72] border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D48493]/45 ${
                        errors.message ? 'border-[#A63A4B]' : 'border-[#D9C5B2] focus:border-[#3B231A]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#992B3D]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4 pt-2">
                    <button
                      type="submit"
                      className="min-h-[46px] px-6 py-3 text-sm sm:text-[15px] font-medium text-[#FDF9F5] bg-[#3B231A] hover:bg-[#4A2C21] rounded-xl shadow-sm transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A]"
                    >
                      Validate &amp; Preview Inquiry
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#6B493D] hover:text-[#3B231A] underline underline-offset-4 cursor-pointer self-center sm:self-auto"
                    >
                      Clear Form
                    </button>
                  </div>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
