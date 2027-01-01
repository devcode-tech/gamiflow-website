export interface SolutionItem {
  readonly slug:
    | 'retail'
    | 'restaurants-cafes'
    | 'ecommerce'
    | 'agencies'
    | 'events';
  readonly navLabel: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly summary: string;
  readonly problem: string;
  readonly campaignName: string;
  readonly campaignSetup: string;
  readonly distribution: string;
  readonly rewards: string;
  readonly formsNote: string;
  readonly outcome: string;
  readonly recommendedFormats: ReadonlyArray<{
    readonly name: string;
    readonly note: string;
    readonly demoHref?: string;
  }>;
  readonly highlights: ReadonlyArray<string>;
}

export const SOLUTIONS: ReadonlyArray<SolutionItem> = [
  {
    slug: 'retail',
    navLabel: 'Retail & Stores',
    eyebrow: 'Solutions · Retail & Physical Stores',
    title: 'Turn checkout queues and store displays into interactive touchpoints.',
    metaTitle: 'Retail & In-Store Promotions | Gamiflow',
    metaDescription:
      'Run branded QR promotions in retail stores with reusable game formats, location-specific reward supply, and staff-verified vouchers.',
    summary:
      'Replace static counter flyers with reusable branded mini-games launched through permanent store QR codes — without reprinting signage every time an offer changes.',
    problem:
      'Shoppers often overlook static counter flyers, and printed promotional displays are expensive to reprint whenever an offer rotates across stores.',
    campaignName: 'Storefront Spin & Win (Illustrative)',
    campaignSetup:
      'Configure Spin Wheel or Catch Drop inside the six-step Experience Builder using your Workspace Brand Kit and store-friendly theme styling.',
    distribution:
      'Assign permanent countertop, window, or receipt QR codes and short links to each store Activation. Switch the active published experience anytime without reprinting existing QR artwork.',
    rewards:
      'Issue Gamiflow-managed vouchers verified in person by authorized store staff inside Counter Redemption, or distribute external coupon codes imported from CSV for your existing POS checkout.',
    formsNote:
      'Optionally add a published before-play form on eligible flows with separate service consent and marketing opt-in. After-play forms depend on the selected format and are not available on standalone Arcade, Skill, or Luck games.',
    outcome:
      'Support shopper engagement and repeat-visit incentives while keeping per-store reward supply controlled and avoiding frequent signage reprints.',
    recommendedFormats: [
      {
        name: 'Spin Wheel',
        note: 'Fast instant-draw experience ideal for checkout queues and storefront windows.',
        demoHref: '/play/spin-wheel',
      },
      {
        name: 'Catch Drop',
        note: 'Timed arcade game with customizable branded targets and hazards.',
        demoHref: '/play/catch-drop',
      },
      {
        name: 'Scratch Card',
        note: 'Familiar foil-reveal interaction suited to in-store promo drops.',
        demoHref: '/play/scratch-card',
      },
    ],
    highlights: [
      'Permanent store QR codes',
      'Location-specific reward supply',
      'Staff-verified Gamiflow vouchers',
      'Reviewed external POS coupon CSV imports',
    ],
  },
  {
    slug: 'restaurants-cafes',
    navLabel: 'Restaurants & Cafés',
    eyebrow: 'Solutions · Hospitality & Dining',
    title: 'Engage guests while orders are prepared and invite return visits.',
    metaTitle: 'Restaurants & Cafés Promotions | Gamiflow',
    metaDescription:
      'Engage dining guests with tabletop QR mini-games, free add-on vouchers, and per-location reward caps built for restaurants and cafés.',
    summary:
      'Give table tents, takeaway bags, and receipt stands a playful browser experience that runs with zero app downloads and supports simple counter verification.',
    problem:
      'Table tents and printed menus rarely encourage guests to return for another visit or help multi-branch cafés manage separate promotional stock cleanly.',
    campaignName: 'Roast & Bloom Table Rush (Illustrative)',
    campaignSetup:
      'Launch Tap Reaction or Scratch Card styled with warm hospitality palettes, custom food or beverage imagery, and optional short feedback fields where supported.',
    distribution:
      'Map tabletop QR stands, packaging inserts, or receipt links to each café branch Activation so offers can be swapped without replacing printed stands.',
    rewards:
      'Offer reusable free add-on vouchers or next-visit discounts with shared or branch-specific supply limits, expiry windows, and staff-verified counter redemption.',
    formsNote:
      'Keep play frictionless with no form, or attach a published before-play form on eligible flows. After-play forms are supported on Tap Reaction and Brand Quiz — not on standalone Luck or Arcade games.',
    outcome:
      'Make wait times memorable and support repeat visits with clear, staff-friendly fulfillment across participating locations.',
    recommendedFormats: [
      {
        name: 'Tap Reaction',
        note: 'Quick 10–15 second reflex challenge that fits naturally into espresso wait times.',
        demoHref: '/play/tap-reaction',
      },
      {
        name: 'Scratch Card',
        note: 'Simple reveal experience for instant drink add-ons or next-visit perks.',
        demoHref: '/play/scratch-card',
      },
      {
        name: 'Brand Quiz',
        note: 'Server-graded trivia highlighting menu stories, origins, or seasonal pairings.',
        demoHref: '/play/brand-quiz',
      },
    ],
    highlights: [
      'Tabletop & receipt QR touchpoints',
      'Zero app installs for guests',
      'Per-café reward supply caps',
      'Counter Redemption verification',
    ],
  },
  {
    slug: 'ecommerce',
    navLabel: 'E-commerce',
    eyebrow: 'Solutions · Online Stores & DTC',
    title: 'Embed playable discovery and promotional codes on your storefront.',
    metaTitle: 'E-commerce Interactive Promotions | Gamiflow',
    metaDescription:
      'Embed branded browser mini-games on authorized HTTPS storefront pages and distribute imported external coupon codes without replacing your checkout.',
    summary:
      'Replace repetitive static popup banners with interactive discovery quizzes and instant-reveal promotions restricted to your approved website origins.',
    problem:
      'Generic popup banners feel repetitive and often expose a single static discount code across every visitor instead of managing controlled code batches.',
    campaignName: 'Storefront Discovery & Offer (Illustrative)',
    campaignSetup:
      'Build Product Finder, Brand Quiz, or Scratch Card experiences using your Brand Kit and optional published consent forms where supported.',
    distribution:
      'Embed directly onto approved HTTPS landing or campaign pages configured in Workspace Settings → Sites, or share direct campaign links from email and social channels.',
    rewards:
      'Import external coupon codes exported from your ecommerce checkout via reviewed CSV batches (with duplicate checks). External coupons are redeemed in your own checkout and are not automatically synced back to Gamiflow.',
    formsNote:
      'Use no form for instant play, or collect consented email and preferences with separate required service consent and optional marketing opt-in. Timing availability depends on the chosen format.',
    outcome:
      'Support interactive product discovery, opt-in collection, and controlled code distribution while keeping your existing checkout unchanged.',
    recommendedFormats: [
      {
        name: 'Product Finder',
        note: 'Guided interactive quiz helping shoppers explore relevant items.',
        demoHref: '/play/product-finder',
      },
      {
        name: 'Scratch Card',
        note: 'Tactile reveal moment paired with imported checkout coupon codes.',
        demoHref: '/play/scratch-card',
      },
      {
        name: 'Brand Quiz',
        note: 'Educate visitors about ingredients, fit, or product collections.',
        demoHref: '/play/brand-quiz',
      },
    ],
    highlights: [
      'Authorized HTTPS website embeds',
      'Reviewed CSV coupon imports',
      'Separate service & marketing consent',
      'No checkout replacement needed',
    ],
  },
  {
    slug: 'agencies',
    navLabel: 'Marketing Agencies',
    eyebrow: 'Solutions · Agencies & Multi-Client Teams',
    title: 'Launch repeatable branded client campaigns without custom game builds.',
    metaTitle: 'Marketing Agencies & Client Activations | Gamiflow',
    metaDescription:
      'Operate repeatable interactive client campaigns across workspaces with reusable Game Studio presets, Brand Kits, QR activations, and CSV reporting.',
    summary:
      'Standardize promotional activations across retail, hospitality, and event clients using reusable presets and workspace-scoped data isolation.',
    problem:
      'Custom HTML5 campaign builds often take weeks of engineering time and are hard to rebrand, govern, or reuse across multiple client branches.',
    campaignName: 'Multi-Branch Brand Activation (Illustrative)',
    campaignSetup:
      'Customize reusable Game Studio presets across 18 Studio formats or configure all 38 catalog formats in the Experience Builder (plan availability applies), alongside shared Brand Kits, themes, and versioned forms.',
    distribution:
      'Organize client stores, events, and web embeds as Activations with permanent QR codes, short links, and authorized website embeds across campaigns.',
    rewards:
      'Attach reusable reward definitions using either Gamiflow-managed vouchers (staff-verified in person) or reviewed external coupon CSV imports, with workspace-scoped participation and reward reporting.',
    formsNote:
      'Configure format-supported consent forms once and attach published versions cleanly. Service consent and optional marketing opt-in stay separated per experience.',
    outcome:
      'Deliver repeatable client activations faster while preserving strict workspace separation and predictable campaign setup.',
    recommendedFormats: [
      {
        name: 'Spin Wheel',
        note: 'Client-ready instant-win mechanic adaptable to any Brand Kit.',
        demoHref: '/play/spin-wheel',
      },
      {
        name: 'Match Matrix',
        note: 'Puzzle experience suited to product launches and themed promotions.',
        demoHref: '/play/match-matrix',
      },
      {
        name: 'Poll & Battle',
        note: 'Audience engagement and voting format for brand awareness campaigns.',
        demoHref: '/play/poll-battle',
      },
    ],
    highlights: [
      '18 reusable Game Studio presets',
      'Workspace-scoped data isolation',
      'Multi-location Activation management',
      'Plan-scoped analytics & CSV export',
    ],
  },
  {
    slug: 'events',
    navLabel: 'Events & Exhibitions',
    eyebrow: 'Solutions · Events, Trade Shows & Pop-Ups',
    title: 'Draw booth traffic with quick mobile games and controlled perk supply.',
    metaTitle: 'Events & Trade Show Activations | Gamiflow',
    metaDescription:
      'Turn event booths, signage, and live pop-ups into engaging mobile browser experiences with permanent QR codes and controlled booth reward stock.',
    summary:
      'Engage event attendees right on their phones — no kiosk app installs required — and keep booth giveaway quantities capped per Activation.',
    problem:
      'Static booth signage blends into crowded exhibition halls, and untracked giveaways run out early without capturing clear engagement totals.',
    campaignName: 'Booth Challenge & Perk Drop (Illustrative)',
    campaignSetup:
      'Pair fast-paced formats like Tap Reaction, Brand Quiz, or Mystery Box with event branding and optional short attendee registration forms where supported.',
    distribution:
      'Display print-ready Activation QR posters on banners, badges, or flyers alongside shareable short links for event schedules and follow-up messages.',
    rewards:
      'Set activation-specific supply limits and expiry dates for booth swag vouchers or partner offers. Verify managed claims directly inside Counter Redemption so perks are issued once.',
    formsNote:
      'Offer frictionless play with no form for peak foot traffic, or collect attendee details via a published before-play form on eligible flows. After-play forms vary by format.',
    outcome:
      'Create memorable booth interactions while managing finite giveaway inventory and reviewing event engagement metrics cleanly.',
    recommendedFormats: [
      {
        name: 'Tap Reaction',
        note: 'High-energy 10–15 second reflex challenge that keeps lines moving.',
        demoHref: '/play/tap-reaction',
      },
      {
        name: 'Mystery Box',
        note: 'Instant surprise reveal tailored to booth swag or partner perks.',
        demoHref: '/play/mystery-box',
      },
      {
        name: 'Brand Quiz',
        note: 'Short trivia highlighting key talk points or product features.',
        demoHref: '/play/brand-quiz',
      },
    ],
    highlights: [
      'Print-ready QR posters & links',
      'Fast zero-install mobile play',
      'Capped booth giveaway supply',
      'Single-use staff claim checks',
    ],
  },
];

export function getSolutionBySlug(slug: SolutionItem['slug']): SolutionItem {
  const found = SOLUTIONS.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown solution slug: ${slug}`);
  return found;
}
