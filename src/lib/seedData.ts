import type { GalleryItem, SpaPackage, SpaService } from '@/types';

/**
 * Initial DRAFT service catalogue.
 * All records start with published = false and is_draft_price = true.
 * Admin must review and explicitly publish services & prices before they appear publicly.
 */
export const INITIAL_DRAFT_SERVICES: SpaService[] = [
  {
    id: 'draft-svc-swedish',
    slug: 'swedish-massage',
    name: 'Swedish Relaxation Massage',
    category: 'Signature Massage',
    short_description:
      'Long, flowing strokes crafted to quiet the nervous system and restore gentle circulation across the entire body.',
    description:
      'An unhurried, soothing full-body therapy using warm botanical oils and rhythmic effleurage techniques. Designed to soften everyday muscular tension, calm a busy mind, and leave you in a state of deep, unhurried tranquility.',
    duration_minutes: 60,
    price_inr: 1499,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-massage.webp',
    benefits: [
      'Promotes deep physical and mental relaxation',
      'Supports gentle circulation and muscle ease',
      'Helps unwind stress and fatigue',
      'Customizable light-to-medium pressure',
    ],
    preparation_notes:
      'Please arrive 10 minutes prior to your appointment and avoid heavy meals immediately before your session.',
    display_order: 1,
  },
  {
    id: 'draft-svc-deep-tissue',
    slug: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    category: 'Therapeutic Massage',
    short_description:
      'Slow, deliberate pressure targeting deeper muscle layers to ease persistent stiffness and postural tension.',
    description:
      'A focused restorative massage designed for areas holding chronic tightness across the back, shoulders, and neck. Your therapist works methodically at your comfort threshold to release knots and restore natural ease of movement.',
    duration_minutes: 60,
    price_inr: 1799,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-thai-deep.webp',
    benefits: [
      'Targets stubborn muscular knots and tightness',
      'Supports shoulder, neck, and lower-back comfort',
      'Tailored firm pressure calibrated to your preference',
      'Encourages long-lasting muscular ease',
    ],
    preparation_notes:
      'Communicate your preferred pressure level before and during the session. Hydrate well afterwards.',
    display_order: 2,
  },
  {
    id: 'draft-svc-aromatherapy',
    slug: 'aromatherapy',
    name: 'Aromatherapy Massage',
    category: 'Signature Massage',
    short_description:
      'Sensory wellness combining gentle bodywork with carefully selected aromatic botanical essential oil blends.',
    description:
      'Immerse yourself in the calm of pure botanical essences paired with flowing, meditative massage techniques. Choose an aromatic profile tailored to your mood—whether grounding, uplifting, or deeply restful.',
    duration_minutes: 60,
    price_inr: 1799,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-massage.webp',
    benefits: [
      'Engages the senses with refined botanical aromas',
      'Encourages calm, restful relaxation',
      'Nourishes skin with warm natural carrier oils',
      'Creates an unhurried sanctuary experience',
    ],
    preparation_notes:
      'Let your therapist know about any fragrance or essential oil sensitivities prior to your treatment.',
    display_order: 3,
  },
  {
    id: 'draft-svc-thai',
    slug: 'thai-massage',
    name: 'Thai Massage',
    category: 'Traditional Therapy',
    short_description:
      'Assisted passive stretching and rhythmic acupressure performed in calm harmony to restore flexibility and balance.',
    description:
      'Rooted in traditional Eastern wellness practices, this invigorating yet serene therapy blends guided stretches with rhythmic palm and thumb pressure along energy pathways to leave the body feeling open, light, and re-energized.',
    duration_minutes: 60,
    price_inr: 1599,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-thai-deep.webp',
    benefits: [
      'Supports natural joint mobility and suppleness',
      'Relieves stiffness from prolonged sitting',
      'Balances energy without heavy oils',
      'Performed in comfortable, relaxed attire',
    ],
    preparation_notes:
      'Comfortable loose-fitting spa attire is provided for ease of movement during assisted stretching.',
    display_order: 4,
  },
  {
    id: 'draft-svc-reflexology',
    slug: 'foot-reflexology',
    name: 'Foot Reflexology',
    category: 'Targeted Ritual',
    short_description:
      'Focused pressure-point therapy for the feet and lower legs to soothe fatigue and restore grounding calm.',
    description:
      'Begin with a warm soothing ritual followed by attentive reflex-point bodywork across the soles, ankles, and calves. Ideal as a standalone reset during a busy week or paired seamlessly with a full-body massage.',
    duration_minutes: 30,
    price_inr: 799,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-reflexology.webp',
    benefits: [
      'Relieves tired, overworked feet and calves',
      'Promotes deep grounding relaxation',
      'Ideal quick wellness pause in Satellite, Ahmedabad',
      'Pairs effortlessly with body therapies',
    ],
    preparation_notes:
      'No special preparation required; comfortable attire allowing lower-leg access is helpful.',
    display_order: 5,
  },
  {
    id: 'draft-svc-full-body',
    slug: 'full-body-massage',
    name: 'Full Body Massage',
    category: 'Extended Ritual',
    short_description:
      'An extended 90-minute head-to-toe restorative sanctuary session tailored completely to your pace and comfort.',
    description:
      'Our most unhurried single-session bodywork experience. Ninety uninterrupted minutes allow your therapist to dedicate thoughtful attention to every area—from scalp and shoulders to back, legs, and feet—for complete renewal.',
    duration_minutes: 90,
    price_inr: 2499,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/experience-suite.webp',
    benefits: [
      'Extended 90-minute unhurried head-to-toe care',
      'Personalized blend of soothing and tension-relieving techniques',
      'Dedicated time for high-stress zones',
      'Deeply restorative luxury spa experience',
    ],
    preparation_notes:
      'Arrive 10–15 minutes early to settle in with a warm beverage and share your comfort preferences.',
    display_order: 6,
  },
  {
    id: 'draft-svc-body-scrub',
    slug: 'body-scrub',
    name: 'Body Scrub',
    category: 'Body Polish',
    short_description:
      'Gentle mineral and botanical exfoliation to sweep away dullness and reveal luminous, velvety-soft skin.',
    description:
      'A revitalizing full-body polish using finely milled natural exfoliants blended with nourishing oils. Followed by a warm rinse and hydrating finish to leave your skin smooth, refreshed, and delicately radiant.',
    duration_minutes: 45,
    price_inr: 1499,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-scrub-facial.webp',
    benefits: [
      'Smooths and refines skin texture gently',
      'Leaves skin feeling supple and hydrated',
      'Ideal prelude to a relaxing full-body massage',
      'Refreshes tired, city-stressed skin',
    ],
    preparation_notes: 'Avoid shaving or waxing within 24 hours prior to a body exfoliation ritual.',
    display_order: 7,
  },
  {
    id: 'draft-svc-facial',
    slug: 'premium-facial',
    name: 'Premium Facial',
    category: 'Skin Ritual',
    short_description:
      'A serene, bespoke skin-nourishing ritual designed to cleanse, hydrate, and restore a calm natural glow.',
    description:
      'Indulge in a thoughtful facial ritual combining gentle cleansing, botanical nourishment, soothing facial massage, and restorative hydration in a tranquil private suite.',
    duration_minutes: 45,
    price_inr: 1499,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-scrub-facial.webp',
    benefits: [
      'Gently cleanses and refreshes urban skin',
      'Deeply hydrates for a supple, luminous finish',
      'Includes calming facial and temple massage',
      'Tailored to your skin comfort',
    ],
    preparation_notes:
      'Please inform your therapist of any skin sensitivities or active skincare products you are currently using.',
    display_order: 8,
  },
  {
    id: 'draft-svc-couple',
    slug: 'couple-massage',
    name: 'Couple Massage',
    category: 'Shared Sanctuary',
    short_description:
      'A serene side-by-side massage ritual in a private candlelit suite curated for two guests to unwind together.',
    description:
      'Share an unhurried hour of tranquility together in our private couple suite. Two therapists work in peaceful synchronicity, adapting pressure and aromatic oils individually so each guest enjoys a personalized experience.',
    duration_minutes: 60,
    price_inr: 3499,
    is_draft_price: true,
    published: false,
    featured: true,
    image_url: '/images/service-couple.webp',
    benefits: [
      'Private, tranquil side-by-side suite for two',
      'Individually tailored massage pressure for each guest',
      'Calm, candlelit luxury ambience',
      'Thoughtful choice for anniversaries or quiet retreats',
    ],
    preparation_notes: 'Advance appointment requests are recommended for our private couple suite.',
    display_order: 9,
  },
];

/**
 * Initial DRAFT packages.
 * Published = false until explicitly approved by RealSparsh Spa management.
 */
export const INITIAL_DRAFT_PACKAGES: SpaPackage[] = [
  {
    id: 'draft-pkg-signature',
    slug: 'signature-relaxation-package',
    name: 'Signature Relaxation Package',
    tagline: 'Unhurried Calm & Grounding Ritual',
    description:
      'A thoughtful pairing of our signature full-body relaxation massage and soothing foot reflexology for an effortless afternoon reset.',
    inclusions: [
      '60-minute Swedish Relaxation Massage',
      '30-minute Foot Reflexology',
      'Warm herbal welcome beverage',
      'Private suite relaxation time',
    ],
    duration_minutes: 90,
    price_inr: 2199,
    is_draft_price: true,
    published: false,
    available: true,
    featured: true,
    image_url: '/images/service-massage.webp',
    related_service_slugs: ['swedish-massage', 'foot-reflexology'],
    display_order: 1,
  },
  {
    id: 'draft-pkg-premium',
    slug: 'premium-wellness-experience',
    name: 'Premium Wellness Experience',
    tagline: 'Botanical Polish & Deep Restoration',
    description:
      'Combine radiant skin renewal with deeply comforting aromatherapy bodywork in one seamless luxury wellness journey.',
    inclusions: [
      '45-minute Gentle Body Scrub',
      '60-minute Aromatherapy Massage',
      'Warm shower & hydrating finish',
      'Complimentary herbal infusion',
    ],
    duration_minutes: 105,
    price_inr: 2999,
    is_draft_price: true,
    published: false,
    available: true,
    featured: true,
    image_url: '/images/service-scrub-facial.webp',
    related_service_slugs: ['body-scrub', 'aromatherapy'],
    display_order: 2,
  },
  {
    id: 'draft-pkg-couple',
    slug: 'couple-wellness-experience',
    name: 'Couple Wellness Experience',
    tagline: 'Private Sanctuary for Two',
    description:
      'An intimate shared sanctuary experience crafted for two, blending synchronized massage therapy with tranquil private suite ambience.',
    inclusions: [
      '60-minute Side-by-Side Couple Massage',
      '30-minute Foot Reflexology for Two',
      'Warm aromatic oil selection',
      'Dedicated private couple suite',
    ],
    duration_minutes: 90,
    price_inr: 4699,
    is_draft_price: true,
    published: false,
    available: true,
    featured: true,
    image_url: '/images/service-couple.webp',
    related_service_slugs: ['couple-massage', 'foot-reflexology'],
    display_order: 3,
  },
  {
    id: 'draft-pkg-rejuvenation',
    slug: 'full-body-rejuvenation',
    name: 'Full Body Rejuvenation',
    tagline: 'Head-to-Toe Renewal Ritual',
    description:
      'Our most comprehensive single-guest sanctuary retreat uniting extended bodywork, gentle exfoliation, and luminous facial care.',
    inclusions: [
      '60-minute Full Body Relaxation or Deep Tissue Massage',
      '45-minute Body Scrub',
      '45-minute Premium Facial',
      'Unhurried private lounge relaxation',
    ],
    duration_minutes: 150,
    price_inr: 3999,
    is_draft_price: true,
    published: false,
    available: true,
    featured: true,
    image_url: '/images/experience-suite.webp',
    related_service_slugs: ['full-body-massage', 'body-scrub', 'premium-facial'],
    display_order: 4,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Tranquil Arrival Sanctuary',
    alt_text:
      'RealSparsh Spa serene architectural interior with warm timber slats and calm lighting in Satellite, Ahmedabad',
    category: 'Spa Interior',
    image_url: '/images/hero-spa.webp',
    storage_path: null,
    published: true,
    display_order: 1,
  },
  {
    id: 'gal-2',
    title: 'Lounge & Herbal Tea Ritual',
    alt_text:
      'Quiet wellness lounge with honed travertine stone and warm ivory linens at RealSparsh Spa',
    category: 'Ambience',
    image_url: '/images/welcome-sanctuary.webp',
    storage_path: null,
    published: true,
    display_order: 2,
  },
  {
    id: 'gal-3',
    title: 'Private Treatment Suite',
    alt_text:
      'Immaculate private spa treatment room with heated linen bed and botanical oils at RealSparsh Spa',
    category: 'Treatment Rooms',
    image_url: '/images/experience-suite.webp',
    storage_path: null,
    published: true,
    display_order: 3,
  },
  {
    id: 'gal-4',
    title: 'Couple Sanctuary Suite',
    alt_text: 'Luxury private couple spa suite with dual massage beds and warm ambient lighting',
    category: 'Treatment Rooms',
    image_url: '/images/service-couple.webp',
    storage_path: null,
    published: true,
    display_order: 4,
  },
  {
    id: 'gal-5',
    title: 'Botanical Essential Oils',
    alt_text: 'Warm amber apothecary oils and smooth basalt stones arranged for aromatherapy massage',
    category: 'Wellness Experience',
    image_url: '/images/service-massage.webp',
    storage_path: null,
    published: true,
    display_order: 5,
  },
  {
    id: 'gal-6',
    title: 'Traditional Herbal Compress',
    alt_text: 'Woven Thai herbal compress and warm botanical oils in dimly lit luxury suite',
    category: 'Wellness Experience',
    image_url: '/images/service-thai-deep.webp',
    storage_path: null,
    published: true,
    display_order: 6,
  },
  {
    id: 'gal-7',
    title: 'Skincare & Body Polish Ritual',
    alt_text: 'Handcrafted ceramic bowls with fine mineral salt scrub and botanical skincare',
    category: 'Wellness Experience',
    image_url: '/images/service-scrub-facial.webp',
    storage_path: null,
    published: true,
    display_order: 7,
  },
  {
    id: 'gal-8',
    title: 'Reflexology Foot Bath',
    alt_text: 'Hammered brushed brass foot bath basin with warm water and delicate floating petals',
    category: 'Ambience',
    image_url: '/images/service-reflexology.webp',
    storage_path: null,
    published: true,
    display_order: 8,
  },
];
