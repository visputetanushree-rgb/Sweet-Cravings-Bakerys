export type ProductCategory = 'Cakes & Cupcakes' | 'Pastries & Tarts';

export interface BakeryProduct {
  id: string;
  name: string;
  category: ProductCategory;
  portion: string;
  price: number;
  description: string;
  ingredients: string[];
  imageUrl: string;
  imageAlt: string;
  availability: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  schedule: string;
  savingsLabel: string;
  samplePrice: string;
  originalPrice: string;
  description: string;
  terms: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Storefront' | 'Cakes & Tarts' | 'Viennoiserie & Sweets';
  caption: string;
  imageUrl: string;
}

export interface SampleTestimonial {
  id: string;
  name: string;
  context: string;
  occasion: string;
  rating: number;
  quote: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_sweet_cravings_1797436705937.jpg';
export const ABOUT_PRIMARY_IMAGE = '/src/assets/images/product_strawberry_tart_1797436707574.jpg';
export const ABOUT_SECONDARY_IMAGE = '/src/assets/images/product_pastel_macarons_1797436707446.jpg';

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  {
    id: 'chocolate-truffle-cake',
    name: 'Chocolate Truffle Cake',
    category: 'Cakes & Cupcakes',
    portion: '8-inch whole cake',
    price: 44.0,
    description:
      'Three velvety cocoa sponge layers finished with whipped 70% Belgian dark chocolate truffle ganache and fresh raspberries.',
    ingredients: [
      '70% Belgian Dark Chocolate',
      'Cultured Creamery Butter',
      'Organic Raspberries',
      'Free-Range Eggs',
    ],
    imageUrl: '/src/assets/images/product_chocolate_cake_1797436704944.jpg',
    imageAlt: 'Chocolate Truffle Cake topped with dark chocolate curls and raspberries on a cream pedestal',
    availability: 'Daily & Custom Orders',
  },
  {
    id: 'strawberry-cupcake',
    name: 'Strawberry Cupcake',
    category: 'Cakes & Cupcakes',
    portion: 'Box of 4 cupcakes',
    price: 18.0,
    description:
      'Tender Madagascar vanilla crumb piped high with pastel strawberry Swiss meringue buttercream and dark cocoa shavings.',
    ingredients: [
      'Wild Strawberry Puree',
      'Madagascar Bourbon Vanilla',
      'Swiss Meringue Buttercream',
      'Dark Chocolate Curls',
    ],
    imageUrl: '/src/assets/images/product_blush_cupcakes_1797436707676.jpg',
    imageAlt: 'Gourmet Strawberry Cupcakes piped with pastel pink buttercream and chocolate curls',
    availability: 'Baked Every Morning',
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'Pastries & Tarts',
    portion: 'Box of 2 croissants',
    price: 9.25,
    description:
      '72-hour cold-fermented dough laminated with Normandy-style cultured butter for crisp, caramelized, honeycombed layers.',
    ingredients: ['Cultured French Butter', 'Stone-Milled Flour', 'Wildflower Honey', 'Sea Salt'],
    imageUrl: '/src/assets/images/product_butter_croissant_1797436706404.jpg',
    imageAlt: 'Golden flaky laminated Butter Croissants on warm cream linen beside espresso',
    availability: '7:30 AM Fresh Batch',
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    category: 'Cakes & Cupcakes',
    portion: '7-inch baked cake',
    price: 36.0,
    description:
      'Silky mascarpone and cream cheese custard baked over toasted graham crust, finished with spiced blueberry compote.',
    ingredients: [
      'Whipped Mascarpone',
      'Wild Oregon Blueberries',
      'Tahitian Vanilla Bean',
      'Brown Butter Graham Crust',
    ],
    imageUrl: '/src/assets/images/product_blueberry_cheesecake_1797583915909.jpg',
    imageAlt: 'Slice of baked Blueberry Cheesecake topped with glossy berry compote, fresh blueberries, and mint on a stoneware plate',
    availability: 'Chilled Daily Display',
  },
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    category: 'Pastries & Tarts',
    portion: 'Box of 4 squares',
    price: 16.5,
    description:
      'Crackly-top fudgy squares folded with roasted hazelnut chunks, bittersweet chocolate callets, and flaky Maldon sea salt.',
    ingredients: [
      'Bittersweet Cocoa Mass',
      'Toasted Hazelnuts',
      'Browned Cultured Butter',
      'Flaky Sea Salt',
    ],
    imageUrl: '/src/assets/images/product_chocolate_brownie_1797583916180.jpg',
    imageAlt: 'Stack of fudgy dark Chocolate Brownies drizzled with ganache, roasted hazelnuts, and flaky sea salt on a ceramic plate',
    availability: 'Morning & Afternoon Batches',
  },
  {
    id: 'vanilla-pastry',
    name: 'Vanilla Pastry',
    category: 'Pastries & Tarts',
    portion: 'Box of 2 pastries',
    price: 11.5,
    description:
      'Crisp caramelized puff pastry layered with Madagascar vanilla bean diplomat cream and a delicate blush rosewater glaze.',
    ingredients: [
      'Madagascar Vanilla Pods',
      'Caramelized Puff Pastry',
      'Heavy Whipping Cream',
      'Rosewater Sugar Glaze',
    ],
    imageUrl: '/src/assets/images/product_vanilla_pastry_1797583916691.jpg',
    imageAlt: 'Layered French Vanilla Pastry mille-feuille with vanilla bean cream and pastel pink feathered glaze',
    availability: '11:00 AM Patisserie Tray',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'weekend-morning-box',
    title: 'Weekend Morning Pastry Box',
    schedule: 'Saturdays & Sundays · 7:30 AM – 11:30 AM',
    savingsLabel: 'Save $5.50',
    samplePrice: '$24.50',
    originalPrice: '$30.00',
    description:
      'Two Butter Croissants, two Vanilla Pastries, and two Chocolate Brownie squares curated for slow weekend mornings.',
    terms: 'Walk-in or advance inquiry pickup; limit 2 boxes per household.',
  },
  {
    id: 'celebration-cake-pairing',
    title: 'Celebration Cake & Cupcake Duo',
    schedule: '48-Hour Advance Inquiry',
    savingsLabel: 'Save $8.00',
    samplePrice: '$54.00',
    originalPrice: '$62.00',
    description:
      'One whole 8-inch Chocolate Truffle Cake paired with a 4-piece Strawberry Cupcake gift box for effortless celebrations.',
    terms: 'Includes complimentary chocolate plaque inscription for birthdays or anniversaries.',
  },
  {
    id: 'afternoon-tea-flight',
    title: 'Afternoon Cheesecake & Cocoa Flight',
    schedule: 'Tue – Fri · 2:00 PM – 5:00 PM',
    savingsLabel: 'Save $4.00',
    samplePrice: '$22.00',
    originalPrice: '$26.00',
    description:
      'Two slices of Blueberry Cheesecake and two Chocolate Brownies paired with single-origin espresso or rosehip tea.',
    terms: 'Available for patio seating or takeaway pastry box.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-counter',
    title: 'Morning Patisserie Counter',
    category: 'Storefront',
    caption: 'Warm cream marble and walnut display at first light before doors open at 7:30 AM.',
    imageUrl: '/src/assets/images/hero_sweet_cravings_1797436705937.jpg',
  },
  {
    id: 'gal-ganache',
    title: 'Chocolate Truffle Layer Cake',
    category: 'Cakes & Tarts',
    caption: 'Hand-curled dark chocolate ribbons and orchard raspberries over three cocoa sponge tiers.',
    imageUrl: '/src/assets/images/product_chocolate_cake_1797436704944.jpg',
  },
  {
    id: 'gal-tart',
    title: 'Strawberry Rosewater Tartlet',
    category: 'Cakes & Tarts',
    caption: 'Delicate blush rosewater diplomat cream nestled in crisp golden almond crust.',
    imageUrl: '/src/assets/images/product_strawberry_tart_1797436707574.jpg',
  },
  {
    id: 'gal-croissant',
    title: '72-Hour Laminated Butter Croissants',
    category: 'Viennoiserie & Sweets',
    caption: 'Crisp, honeycombed croissant layers pulled from the stone deck oven each morning.',
    imageUrl: '/src/assets/images/product_butter_croissant_1797436706404.jpg',
  },
  {
    id: 'gal-macarons',
    title: 'Blush, Vanilla & Cocoa Macarons',
    category: 'Viennoiserie & Sweets',
    caption: 'Small-batch French macarons rested overnight for crisp shells and silky ganache centers.',
    imageUrl: '/src/assets/images/product_pastel_macarons_1797436707446.jpg',
  },
  {
    id: 'gal-cupcakes',
    title: 'Strawberry Swirl Cupcakes',
    category: 'Cakes & Tarts',
    caption: 'Swiss meringue strawberry buttercream finished with fine dark chocolate curls.',
    imageUrl: '/src/assets/images/product_blush_cupcakes_1797436707676.jpg',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    name: 'Clara Henderson (Fictional Sample)',
    context: 'Sample Fictional Review · Neighborhood Patron',
    occasion: 'Chocolate Truffle Cake',
    rating: 5,
    quote:
      'Ordered the Chocolate Truffle Cake for a family dinner. The sponge stayed remarkably moist and the dark ganache felt rich without being overly sweet.',
  },
  {
    id: 'sample-2',
    name: 'Marcus & Priya Patel (Fictional Sample)',
    context: 'Sample Fictional Review · Weekend Visitors',
    occasion: 'Butter Croissant & Vanilla Pastry',
    rating: 5,
    quote:
      'The flaky butter croissants and vanilla bean pastries have become our Sunday ritual. Even the pastel pastry boxes feel thoughtfully crafted.',
  },
  {
    id: 'sample-3',
    name: 'Elena Morales (Fictional Sample)',
    context: 'Sample Fictional Review · Event Coordinator',
    occasion: 'Strawberry Cupcake & Brownies',
    rating: 5,
    quote:
      'We featured the Strawberry Cupcakes and Chocolate Brownies for a bridal shower dessert table. Guests immediately noticed the light buttercream.',
  },
];

export const BUSINESS_INFO = {
  name: 'Sweet Cravings',
  tagline: 'Artisan Bakery & Patisserie',
  address: '214 Rosewater Lane, Suite B, Portland, OR 97205',
  phone: '(503) 555-0194',
  email: 'hello@sweetcravingsbakery.example',
  hours: [
    {days: 'Tuesday – Friday', time: '7:30 AM – 6:00 PM'},
    {days: 'Saturday – Sunday', time: '7:30 AM – 4:30 PM'},
    {days: 'Monday', time: 'Closed for Prep & Dough Fermentation'},
  ],
};
