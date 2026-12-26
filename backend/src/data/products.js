const products = [
  {
    "name": "Luminous Silk Foundation",
    "brand": "Armani Beauty",
    "category": "liquid-foundations",
    "price": 69,
    "shortDescription": "A weightless liquid foundation with a natural, lit-from-within glow.",
    "description": "Luminous Silk Foundation is a cult-favorite liquid formula that blurs imperfections while keeping skin looking like skin. The fluid texture melts in for medium, buildable coverage and a refined satin finish that photographs beautifully from morning to evening.",
    "highlights": [
      "Buildable medium coverage",
      "Natural satin luminosity",
      "Comfortable all-day wear",
      "Seamless, second-skin finish"
    ],
    "image": "https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/foundation-makeup",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 1
  },
  {
    "name": "Double Wear Stay-in-Place Makeup",
    "brand": "Estée Lauder",
    "category": "liquid-foundations",
    "price": 52,
    "shortDescription": "Long-wear liquid foundation with a flawless matte finish.",
    "description": "A legendary liquid foundation created for lasting coverage. Double Wear stays fresh through heat, humidity, and long days, delivering a polished complexion without looking heavy or mask-like.",
    "highlights": [
      "24-hour wear",
      "Oil-controlling matte finish",
      "Transfer-resistant formula",
      "Extensive shade range"
    ],
    "image": "https://images.unsplash.com/photo-1631730486572-226d1f595b68?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.ulta.com/shop/makeup/face/foundation",
    "featured": true,
    "trending": false,
    "bestseller": true,
    "sortOrder": 2
  },
  {
    "name": "Pro Filt’r Soft Matte Foundation",
    "brand": "Fenty Beauty",
    "category": "liquid-foundations",
    "price": 40,
    "shortDescription": "Soft-matte liquid foundation celebrated for inclusive shade artistry.",
    "description": "Pro Filt’r Soft Matte Longwear Foundation offers a breathable, shine-controlling finish with true-to-tone color. It is designed to look refined in person and on camera, with a lightweight feel that never settles into a flat mask.",
    "highlights": [
      "Soft-matte, pore-diffusing finish",
      "Climate-adaptive wear",
      "Inclusive shade range",
      "Medium to full coverage"
    ],
    "image": "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/fenty-beauty",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 3
  },
  {
    "name": "Studio Fix Fluid SPF 15",
    "brand": "MAC",
    "category": "liquid-foundations",
    "price": 39,
    "shortDescription": "A modern liquid foundation with soft-matte coverage and SPF 15.",
    "description": "Studio Fix Fluid delivers controlled coverage with a natural matte finish. The updated texture feels flexible on skin, making it a reliable choice for polished everyday makeup and event-ready looks.",
    "highlights": [
      "Soft-matte finish",
      "SPF 15 protection",
      "Skin-smoothing coverage",
      "Comfortable liquid texture"
    ],
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.ulta.com/brand/mac",
    "featured": false,
    "trending": true,
    "bestseller": false,
    "sortOrder": 4
  },
  {
    "name": "Naked3 Eyeshadow Palette",
    "brand": "Urban Decay",
    "category": "eyeshadows",
    "price": 56,
    "shortDescription": "A rose-hued palette of wearable neutrals and romantic shimmer.",
    "description": "Naked3 is a softly feminine eyeshadow palette designed around rosy neutrals. Creamy mattes and refined metallics blend easily for daytime polish or evening dimension without looking costume-like.",
    "highlights": [
      "12 coordinated rose-neutral shades",
      "Blendable matte and shimmer finishes",
      "High-pigment payoff",
      "Travel-ready mirrored compact"
    ],
    "image": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/eyeshadow-palettes",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 5
  },
  {
    "name": "Modern Renaissance Palette",
    "brand": "Anastasia Beverly Hills",
    "category": "eyeshadows",
    "price": 49,
    "shortDescription": "Warm berry and terracotta shadows with couture-level pigment.",
    "description": "Modern Renaissance pairs romantic berry tones with warm earth shades for looks that feel rich, modern, and editorial. The formula is buttery, highly blendable, and designed for both soft glam and statement eyes.",
    "highlights": [
      "14 warm romantic shades",
      "Velvety, blendable texture",
      "Intense color payoff",
      "Ideal for day-to-night looks"
    ],
    "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.ulta.com/shop/makeup/eyes/eyeshadow",
    "featured": true,
    "trending": false,
    "bestseller": true,
    "sortOrder": 6
  },
  {
    "name": "Celestial Odyssey Palette",
    "brand": "Charlotte Tilbury",
    "category": "eyeshadows",
    "price": 55,
    "shortDescription": "A champagne-and-bronze palette for luminous, elegant eyes.",
    "description": "Celestial-inspired shadows in champagne, bronze, and cocoa create a soft-focus, expensive-looking eye. The textures catch light gently, making this palette a favorite for refined evening makeup.",
    "highlights": [
      "Luminous metallic finishes",
      "Easy everyday glam",
      "Smooth, crease-resistant wear",
      "Elegant compact design"
    ],
    "image": "https://images.unsplash.com/photo-1515688594390-b649af70d282?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.charlottetilbury.com/",
    "featured": false,
    "trending": true,
    "bestseller": false,
    "sortOrder": 7
  },
  {
    "name": "Soft Glam Eyeshadow Palette",
    "brand": "Anastasia Beverly Hills",
    "category": "eyeshadows",
    "price": 45,
    "shortDescription": "Neutral glamour in mattes, satins, and warm metallics.",
    "description": "Soft Glam is designed for wearable luxury. Warm taupes, golds, and chocolate browns layer effortlessly for a softly defined eye that feels polished rather than overdone.",
    "highlights": [
      "Everyday-to-evening versatility",
      "Richly pigmented neutrals",
      "Silky blendable formula",
      "Universally flattering tones"
    ],
    "image": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/anastasia-beverly-hills",
    "featured": false,
    "trending": false,
    "bestseller": true,
    "sortOrder": 8
  },
  {
    "name": "Rouge Dior Lipstick",
    "brand": "Dior",
    "category": "lipsticks",
    "price": 45,
    "shortDescription": "Couture lipstick with satin color and refined comfort.",
    "description": "Rouge Dior is a signature lipstick known for elegant color, a couture case, and a comfortable satin finish. It delivers rich pigment in a single swipe while keeping lips looking smooth and polished.",
    "highlights": [
      "Satin couture finish",
      "High-impact color",
      "Comfortable wear",
      "Iconic refillable case"
    ],
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.dior.com/en_us/beauty",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 9
  },
  {
    "name": "Matte Revolution Lipstick",
    "brand": "Charlotte Tilbury",
    "category": "lipsticks",
    "price": 35,
    "shortDescription": "A hydrating matte lipstick with a cashmere-soft feel.",
    "description": "Matte Revolution delivers the look of a modern matte without the dry, tight feeling. Shades like Pillow Talk have become beauty signatures for a reason: they flatter, last, and look expensive.",
    "highlights": [
      "Hydrating matte finish",
      "Universally flattering shades",
      "Smooth, non-drying wear",
      "Elegant gold packaging"
    ],
    "image": "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.charlottetilbury.com/us/product/matte-revolution-lipstick",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 10
  },
  {
    "name": "Lipstick in Ruby Woo",
    "brand": "MAC",
    "category": "lipsticks",
    "price": 23,
    "shortDescription": "The iconic blue-red matte lipstick that never goes out of style.",
    "description": "Ruby Woo is a beauty classic: a vivid blue-red with a retro matte finish. It is the kind of lipstick that instantly defines a look, from daytime confidence to evening glamour.",
    "highlights": [
      "Iconic blue-red shade",
      "Classic matte finish",
      "Bold, lasting color",
      "A true beauty-bag staple"
    ],
    "image": "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.ulta.com/p/lipstick-xlsImpprod10791750",
    "featured": false,
    "trending": true,
    "bestseller": true,
    "sortOrder": 11
  },
  {
    "name": "Lip Color in Spanish Pink",
    "brand": "Tom Ford",
    "category": "lipsticks",
    "price": 59,
    "shortDescription": "A creamy luxury lipstick with luminous, fashion-week color.",
    "description": "Tom Ford Lip Color is known for creamy texture, saturated pigment, and a finish that feels unmistakably luxurious. Spanish Pink is a refined rose that elevates everyday makeup with quiet glamour.",
    "highlights": [
      "Creamy, high-shine color",
      "Luxurious weightless feel",
      "Rich one-swipe pigment",
      "Signature gold packaging"
    ],
    "image": "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/tom-ford-beauty",
    "featured": true,
    "trending": false,
    "bestseller": false,
    "sortOrder": 12
  },
  {
    "name": "Hollywood Flawless Filter",
    "brand": "Charlotte Tilbury",
    "category": "face-makeup",
    "price": 49,
    "shortDescription": "A complexion booster that creates a soft-focus, red-carpet glow.",
    "description": "Wear it alone, under foundation, or mixed in for a luminous veil of color. Hollywood Flawless Filter blurs the look of pores and leaves skin with a refined, candlelit radiance.",
    "highlights": [
      "Soft-focus glow",
      "Can be worn alone or layered",
      "Hydrating complexion booster",
      "Photography-friendly finish"
    ],
    "image": "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/charlotte-tilbury",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 13
  },
  {
    "name": "Soft Pinch Liquid Blush",
    "brand": "Rare Beauty",
    "category": "face-makeup",
    "price": 23,
    "shortDescription": "A weightless liquid blush with a natural, pinch-of-color finish.",
    "description": "Soft Pinch Liquid Blush blends in seconds for a fresh, healthy flush. A little goes a long way, making it ideal for both minimal makeup and softly sculpted looks.",
    "highlights": [
      "Highly pigmented liquid formula",
      "Natural, skin-like finish",
      "Easy to blend",
      "Long-wearing color"
    ],
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/rare-beauty",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 14
  },
  {
    "name": "Radiant Creamy Concealer",
    "brand": "NARS",
    "category": "face-makeup",
    "price": 32,
    "shortDescription": "A creamy concealer that brightens and covers with a natural finish.",
    "description": "Radiant Creamy Concealer is a makeup-artist favorite for under-eyes and targeted coverage. It conceals without looking heavy and leaves a softly radiant, well-rested finish.",
    "highlights": [
      "Medium, buildable coverage",
      "Brightening radiant finish",
      "Crease-resistant wear",
      "Multi-use complexion essential"
    ],
    "image": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.ulta.com/brand/nars",
    "featured": false,
    "trending": false,
    "bestseller": true,
    "sortOrder": 15
  },
  {
    "name": "Advanced Night Repair Serum",
    "brand": "Estée Lauder",
    "category": "skincare",
    "price": 82,
    "shortDescription": "A nightly repairing serum for smoother, more radiant-looking skin.",
    "description": "Advanced Night Repair is a prestige skincare icon. Used as part of an evening ritual, it helps skin look smoother, more hydrated, and ready for makeup the next morning.",
    "highlights": [
      "Overnight radiance ritual",
      "Lightweight serum texture",
      "Supports a smoother look",
      "Layers beautifully under cream"
    ],
    "image": "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.esteelauder.com/",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 16
  },
  {
    "name": "Moisturizing Cream",
    "brand": "La Mer",
    "category": "skincare",
    "price": 195,
    "shortDescription": "A rich luxury cream for deeply nourished, luminous skin.",
    "description": "La Mer Moisturizing Cream is a sensory ritual as much as a moisturizer. The rich texture cocoons skin, leaving it looking supple, calm, and quietly luminous.",
    "highlights": [
      "Rich, cocooning texture",
      "Luxury daily moisturizer",
      "Comfort for dry skin",
      "Elegant glass jar"
    ],
    "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.cremedelamer.com/",
    "featured": true,
    "trending": false,
    "bestseller": false,
    "sortOrder": 17
  },
  {
    "name": "Hyaluronic Acid 2% + B5",
    "brand": "The Ordinary",
    "category": "skincare",
    "price": 9.9,
    "shortDescription": "A hydrating serum that plumps the look of skin before makeup.",
    "description": "This water-based serum layers easily under moisturizer and foundation. It is a simple, elegant step for skin that looks smoother, fresher, and more makeup-ready.",
    "highlights": [
      "Lightweight hydration",
      "Makeup-prep essential",
      "Simple, effective formula",
      "Accessible daily serum"
    ],
    "image": "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://theordinary.com/",
    "featured": false,
    "trending": true,
    "bestseller": true,
    "sortOrder": 18
  },
  {
    "name": "Gentle Skin Cleanser",
    "brand": "CeraVe",
    "category": "skincare",
    "price": 16,
    "shortDescription": "A barrier-supporting cleanser for a calm, comfortable complexion.",
    "description": "A gentle daily cleanser that removes makeup residue without stripping skin. It is a quiet essential in any beauty routine that values healthy-looking, comfortable skin.",
    "highlights": [
      "Non-stripping cleanse",
      "Suitable for daily use",
      "Supports the skin barrier",
      "Ideal first step in a ritual"
    ],
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.cerave.com/",
    "featured": false,
    "trending": false,
    "bestseller": false,
    "sortOrder": 19
  },
  {
    "name": "Makeup Sponge Trio",
    "brand": "Beautyblender",
    "category": "beauty-essentials",
    "price": 20,
    "shortDescription": "The original makeup sponge for seamless, airbrushed blending.",
    "description": "Beautyblender sponges bounce product into skin for a streak-free finish. Dampen, bounce, and blend foundation, concealer, or cream blush for a professional result at home.",
    "highlights": [
      "Streak-free blending",
      "Works with liquids and creams",
      "Soft, reusable sponge",
      "Artist-favorite application tool"
    ],
    "image": "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sephora.com/shop/beautyblender",
    "featured": true,
    "trending": true,
    "bestseller": true,
    "sortOrder": 20
  },
  {
    "name": "Essential Brush Collection",
    "brand": "Sigma Beauty",
    "category": "beauty-essentials",
    "price": 89,
    "shortDescription": "A curated brush set for complexion, eyes, and finishing touches.",
    "description": "A refined brush wardrobe for everyday artistry. Soft synthetic bristles pick up product evenly and help create blended, expensive-looking makeup with less effort.",
    "highlights": [
      "Face and eye brush edit",
      "Soft synthetic bristles",
      "Balanced, comfortable handles",
      "Ideal starter or upgrade set"
    ],
    "image": "https://images.unsplash.com/photo-1515688594390-b649af70d282?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.sigmabeauty.com/",
    "featured": false,
    "trending": true,
    "bestseller": false,
    "sortOrder": 21
  },
  {
    "name": "Travel Vanity Case",
    "brand": "MZ Wallace",
    "category": "beauty-essentials",
    "price": 125,
    "shortDescription": "A structured beauty case designed for elegant everyday organization.",
    "description": "Keep foundations, lipsticks, and skincare beautifully arranged at home or on the go. This vanity case is a practical luxury for anyone who treats beauty as a ritual.",
    "highlights": [
      "Structured, easy-clean interior",
      "Travel-ready organization",
      "Protects delicate products",
      "Elevated everyday accessory"
    ],
    "image": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.nordstrom.com/browse/beauty",
    "featured": false,
    "trending": false,
    "bestseller": false,
    "sortOrder": 22
  }
];

module.exports = products;
