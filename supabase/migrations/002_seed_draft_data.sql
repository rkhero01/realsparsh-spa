-- ==============================================================================
-- RealSparsh Spa — Initial Seed Data (DRAFT Services & Packages)
--
-- IMPORTANT BUSINESS RULE:
-- All 9 initial services and 4 initial packages are created with `published = false`
-- and `is_draft_price = true`. They represent proposed launch catalogue drafts
-- and MUST be explicitly reviewed, adjusted if needed, and published by an
-- authorized admin before appearing publicly.
--
-- ZERO fake testimonials and ZERO fake appointments are seeded.
-- ==============================================================================

-- 1. Singleton Business Settings (Verified RealSparsh Spa business details)
INSERT INTO public.business_settings (
  id,
  brand_name,
  address_line,
  primary_phone,
  secondary_phone,
  primary_whatsapp_enabled,
  secondary_whatsapp_enabled,
  active_whatsapp_number,
  opening_hours_display,
  opening_hours_published,
  google_maps_url,
  booking_rules_note
) VALUES (
  1,
  'RealSparsh Spa',
  '404, 4th Floor, Maulik Arcade, Near Mansi Circle, Jayma Society, Satellite, Ahmedabad, Gujarat 380015',
  '8469785575',
  '9879465575',
  true,
  false,
  '8469785575',
  NULL,
  false,
  'https://www.google.com/maps/search/?api=1&query=Maulik+Arcade,+Near+Mansi+Circle,+Satellite,+Ahmedabad,+Gujarat+380015',
  'All online bookings are appointment requests subject to confirmation by RealSparsh Spa.'
)
ON CONFLICT (id) DO NOTHING;

-- 2. Default Weekly Availability (IST — Editable by Admin in Booking Settings)
INSERT INTO public.availability (day_of_week, is_open, open_time, close_time, slot_interval_minutes)
VALUES
  (0, true, '10:00', '21:00', 60), -- Sunday
  (1, true, '10:00', '21:00', 60), -- Monday
  (2, true, '10:00', '21:00', 60), -- Tuesday
  (3, true, '10:00', '21:00', 60), -- Wednesday
  (4, true, '10:00', '21:00', 60), -- Thursday
  (5, true, '10:00', '21:00', 60), -- Friday
  (6, true, '10:00', '21:00', 60)  -- Saturday
ON CONFLICT (day_of_week) DO NOTHING;

-- 3. Initial Service Catalogue — ALL DRAFT (published = false, is_draft_price = true)
INSERT INTO public.services (
  slug,
  name,
  category,
  short_description,
  description,
  duration_minutes,
  price_inr,
  is_draft_price,
  published,
  featured,
  image_url,
  benefits,
  preparation_notes,
  display_order
) VALUES
(
  'swedish-massage',
  'Swedish Relaxation Massage',
  'Signature Massage',
  'Long, flowing strokes crafted to quiet the nervous system and restore gentle circulation across the entire body.',
  'An unhurried, soothing full-body therapy using warm botanical oils and rhythmic effleurage techniques. Designed to soften everyday muscular tension, calm a busy mind, and leave you in a state of deep, unhurried tranquility.',
  60,
  1499,
  true,
  false,
  true,
  '/images/service-massage.webp',
  ARRAY['Promotes deep physical and mental relaxation', 'Supports gentle circulation and muscle ease', 'Helps unwind stress and fatigue', 'Customizable light-to-medium pressure'],
  'Please arrive 10 minutes prior to your appointment and avoid heavy meals immediately before your session.',
  1
),
(
  'deep-tissue-massage',
  'Deep Tissue Massage',
  'Therapeutic Massage',
  'Slow, deliberate pressure targeting deeper muscle layers to ease persistent stiffness and postural tension.',
  'A focused restorative massage designed for areas holding chronic tightness across the back, shoulders, and neck. Your therapist works methodically at your comfort threshold to release knots and restore natural ease of movement.',
  60,
  1799,
  true,
  false,
  true,
  '/images/service-thai-deep.webp',
  ARRAY['Targets stubborn muscular knots and tightness', 'Supports shoulder, neck, and lower-back comfort', 'Tailored firm pressure calibrated to your preference', 'Encourages long-lasting muscular ease'],
  'Communicate your preferred pressure level before and during the session. Hydrate well afterwards.',
  2
),
(
  'aromatherapy',
  'Aromatherapy Massage',
  'Signature Massage',
  'Sensory wellness combining gentle bodywork with carefully selected aromatic botanical essential oil blends.',
  'Immerse yourself in the calm of pure botanical essences paired with flowing, meditative massage techniques. Choose an aromatic profile tailored to your mood—whether grounding, uplifting, or deeply restful.',
  60,
  1799,
  true,
  false,
  true,
  '/images/service-massage.webp',
  ARRAY['Engages the senses with refined botanical aromas', 'Encourages calm, restful relaxation', 'Nourishes skin with warm natural carrier oils', 'Creates an unhurried sanctuary experience'],
  'Let your therapist know about any fragrance or essential oil sensitivities prior to your treatment.',
  3
),
(
  'thai-massage',
  'Thai Massage',
  'Traditional Therapy',
  'Assisted passive stretching and rhythmic acupressure performed in calm harmony to restore flexibility and balance.',
  'Rooted in traditional Eastern wellness practices, this invigorating yet serene therapy blends guided stretches with rhythmic palm and thumb pressure along energy pathways to leave the body feeling open, light, and re-energized.',
  60,
  1599,
  true,
  false,
  true,
  '/images/service-thai-deep.webp',
  ARRAY['Supports natural joint mobility and suppleness', 'Relieves stiffness from prolonged sitting', 'Balances energy without heavy oils', 'Performed in comfortable, relaxed attire'],
  'Comfortable loose-fitting spa attire is provided for ease of movement during assisted stretching.',
  4
),
(
  'foot-reflexology',
  'Foot Reflexology',
  'Targeted Ritual',
  'Focused pressure-point therapy for the feet and lower legs to soothe fatigue and restore grounding calm.',
  'Begin with a warm soothing ritual followed by attentive reflex-point bodywork across the soles, ankles, and calves. Ideal as a standalone reset during a busy week or paired seamlessly with a full-body massage.',
  30,
  799,
  true,
  false,
  true,
  '/images/service-reflexology.webp',
  ARRAY['Relieves tired, overworked feet and calves', 'Promotes deep grounding relaxation', 'Ideal quick wellness pause in Satellite, Ahmedabad', 'Pairs effortlessly with body therapies'],
  'No special preparation required; comfortable attire allowing lower-leg access is helpful.',
  5
),
(
  'full-body-massage',
  'Full Body Massage',
  'Extended Ritual',
  'An extended 90-minute head-to-toe restorative sanctuary session tailored completely to your pace and comfort.',
  'Our most unhurried single-session bodywork experience. Ninety uninterrupted minutes allow your therapist to dedicate thoughtful attention to every area—from scalp and shoulders to back, legs, and feet—for complete renewal.',
  90,
  2499,
  true,
  false,
  true,
  '/images/experience-suite.webp',
  ARRAY['Extended 90-minute unhurried head-to-toe care', 'Personalized blend of soothing and tension-relieving techniques', 'Dedicated time for high-stress zones', 'Deeply restorative luxury spa experience'],
  'Arrive 10–15 minutes early to settle in with a warm beverage and share your comfort preferences.',
  6
),
(
  'body-scrub',
  'Body Scrub',
  'Body Polish',
  'Gentle mineral and botanical exfoliation to sweep away dullness and reveal luminous, velvety-soft skin.',
  'A revitalizing full-body polish using finely milled natural exfoliants blended with nourishing oils. Followed by a warm rinse and hydrating finish to leave your skin smooth, refreshed, and delicately radiant.',
  45,
  1499,
  true,
  false,
  true,
  '/images/service-scrub-facial.webp',
  ARRAY['Smooths and refines skin texture gently', 'Leaves skin feeling supple and hydrated', 'Ideal prelude to a relaxing full-body massage', 'Refreshes tired, city-stressed skin'],
  'Avoid shaving or waxing within 24 hours prior to a body exfoliation ritual.',
  7
),
(
  'premium-facial',
  'Premium Facial',
  'Skin Ritual',
  'A serene, bespoke skin-nourishing ritual designed to cleanse, hydrate, and restore a calm natural glow.',
  'Indulge in a thoughtful facial ritual combining gentle cleansing, botanical nourishment, soothing facial massage, and restorative hydration in a tranquil private suite.',
  45,
  1499,
  true,
  false,
  true,
  '/images/service-scrub-facial.webp',
  ARRAY['Gently cleanses and refreshes urban skin', 'Deeply hydrates for a supple, luminous finish', 'Includes calming facial and temple massage', 'Tailored to your skin comfort'],
  'Please inform your therapist of any skin sensitivities or active skincare products you are currently using.',
  8
),
(
  'couple-massage',
  'Couple Massage',
  'Shared Sanctuary',
  'A serene side-by-side massage ritual in a private candlelit suite curated for two guests to unwind together.',
  'Share an unhurried hour of tranquility together in our private couple suite. Two therapists work in peaceful synchronicity, adapting pressure and aromatic oils individually so each guest enjoys a personalized experience.',
  60,
  3499,
  true,
  false,
  true,
  '/images/service-couple.webp',
  ARRAY['Private, tranquil side-by-side suite for two', 'Individually tailored massage pressure for each guest', 'Calm, candlelit luxury ambience', 'Thoughtful choice for anniversaries or quiet retreats'],
  'Advance appointment requests are recommended for our private couple suite.',
  9
)
ON CONFLICT (slug) DO NOTHING;

-- 4. Initial Exclusive Packages — ALL DRAFT (published = false, is_draft_price = true)
INSERT INTO public.packages (
  slug,
  name,
  tagline,
  description,
  inclusions,
  duration_minutes,
  price_inr,
  is_draft_price,
  published,
  available,
  featured,
  image_url,
  related_service_slugs,
  display_order
) VALUES
(
  'signature-relaxation-package',
  'Signature Relaxation Package',
  'Unhurried Calm & Grounding Ritual',
  'A thoughtful pairing of our signature full-body relaxation massage and soothing foot reflexology for an effortless afternoon reset.',
  ARRAY['60-minute Swedish Relaxation Massage', '30-minute Foot Reflexology', 'Warm herbal welcome beverage', 'Private suite relaxation time'],
  90,
  2199,
  true,
  false,
  true,
  true,
  '/images/service-massage.webp',
  ARRAY['swedish-massage', 'foot-reflexology'],
  1
),
(
  'premium-wellness-experience',
  'Premium Wellness Experience',
  'Botanical Polish & Deep Restoration',
  'Combine radiant skin renewal with deeply comforting aromatherapy bodywork in one seamless luxury wellness journey.',
  ARRAY['45-minute Gentle Body Scrub', '60-minute Aromatherapy Massage', 'Warm shower & hydrating finish', 'Complimentary herbal infusion'],
  105,
  2999,
  true,
  false,
  true,
  true,
  '/images/service-scrub-facial.webp',
  ARRAY['body-scrub', 'aromatherapy'],
  2
),
(
  'couple-wellness-experience',
  'Couple Wellness Experience',
  'Private Sanctuary for Two',
  'An intimate shared sanctuary experience crafted for two, blending synchronized massage therapy with tranquil private suite ambience.',
  ARRAY['60-minute Side-by-Side Couple Massage', '30-minute Foot Reflexology for Two', 'Warm aromatic oil selection', 'Dedicated private couple suite'],
  90,
  4699,
  true,
  false,
  true,
  true,
  '/images/service-couple.webp',
  ARRAY['couple-massage', 'foot-reflexology'],
  3
),
(
  'full-body-rejuvenation',
  'Full Body Rejuvenation',
  'Head-to-Toe Renewal Ritual',
  'Our most comprehensive single-guest sanctuary retreat uniting extended bodywork, gentle exfoliation, and luminous facial care.',
  ARRAY['60-minute Full Body Relaxation or Deep Tissue Massage', '45-minute Body Scrub', '45-minute Premium Facial', 'Unhurried private lounge relaxation'],
  150,
  3999,
  true,
  false,
  true,
  true,
  '/images/experience-suite.webp',
  ARRAY['full-body-massage', 'body-scrub', 'premium-facial'],
  4
)
ON CONFLICT (slug) DO NOTHING;

-- 5. Initial Gallery Entries (Curated Luxury Visuals — Admin can upload/replace/delete)
INSERT INTO public.gallery (title, alt_text, category, image_url, published, display_order)
VALUES
  ('Tranquil Arrival Sanctuary', 'RealSparsh Spa serene architectural interior with warm timber slats and calm lighting in Satellite, Ahmedabad', 'Spa Interior', '/images/hero-spa.webp', true, 1),
  ('Lounge & Herbal Tea Ritual', 'Quiet wellness lounge with honed travertine stone and warm ivory linens at RealSparsh Spa', 'Ambience', '/images/welcome-sanctuary.webp', true, 2),
  ('Private Treatment Suite', 'Immaculate private spa treatment room with heated linen bed and botanical oils at RealSparsh Spa', 'Treatment Rooms', '/images/experience-suite.webp', true, 3),
  ('Couple Sanctuary Suite', 'Luxury private couple spa suite with dual massage beds and warm ambient lighting', 'Treatment Rooms', '/images/service-couple.webp', true, 4),
  ('Botanical Essential Oils', 'Warm amber apothecary oils and smooth basalt stones arranged for aromatherapy massage', 'Wellness Experience', '/images/service-massage.webp', true, 5),
  ('Traditional Herbal Compress', 'Woven Thai herbal compress and warm botanical oils in dimly lit luxury suite', 'Wellness Experience', '/images/service-thai-deep.webp', true, 6),
  ('Skincare & Body Polish Ritual', 'Handcrafted ceramic bowls with fine mineral salt scrub and botanical skincare', 'Wellness Experience', '/images/service-scrub-facial.webp', true, 7),
  ('Reflexology Foot Bath', 'Hammered brushed brass foot bath basin with warm water and delicate floating petals', 'Ambience', '/images/service-reflexology.webp', true, 8);
