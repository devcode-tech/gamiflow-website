/**
 * Public customer-facing product changelog entries.
 *
 * How to add a future release entry:
 * 1. Verify the change is actually deployed and healthy in Production (`gamiflow.com` / `app.gamiflow.com`).
 * 2. Use the verified UTC/local production release date (YYYY-MM-DD and formatted label).
 * 3. Write concise, customer-facing descriptions — never include commit SHAs, branch names,
 *    internal milestone IDs, QA details, database migrations, or unreleased roadmap claims.
 * 4. Add plan qualifications wherever format availability, analytics cadence, or add-ons apply.
 * 5. Prepend the new entry to `CHANGELOG_ENTRIES` so the timeline stays newest-first.
 */

export type ChangelogTag = 'New' | 'Improved' | 'Fixed';

export interface ChangelogEntry {
  readonly id: string;
  readonly dateIso: string;
  readonly dateLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly changes: ReadonlyArray<{
    readonly tag: ChangelogTag;
    readonly text: string;
  }>;
}

export const CHANGELOG_ENTRIES: ReadonlyArray<ChangelogEntry> = [
  {
    id: '2027-01-01-motion-and-journey-refinements',
    dateIso: '2027-01-01',
    dateLabel: 'January 1, 2027',
    title: 'Faster mobile hero, smoother motion & accessibility updates',
    summary:
      'Reduced unnecessary mobile downloads, paused offscreen animations, and sharpened contrast and keyboard usability across the marketing site.',
    changes: [
      {
        tag: 'Improved',
        text: 'Eliminated hidden desktop hero artwork downloads on mobile, lowering initial mobile requests and blocking time.',
      },
      {
        tag: 'Improved',
        text: 'Paused continuous hero, wheel, marquee, and footer pointer-tracking work when scrolled offscreen, with an accessible Pause / Resume control on the highlights strip.',
      },
      {
        tag: 'Fixed',
        text: 'Improved color contrast on blue sections, made the footer View Plans button immediately visible, and aligned illustrative chart markers.',
      },
    ],
  },
  {
    id: '2026-12-31-platform-walkthrough',
    dateIso: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'Clearer platform walkthrough & merchant workflow overview',
    summary:
      'Refreshed how Gamiflow presents its core merchant tools so teams can evaluate campaign setup, branding, rewards, and distribution at a glance.',
    changes: [
      {
        tag: 'Improved',
        text: 'Updated the interactive walkthrough to cover six focused views: Dashboard, Experience Builder, Game Studio, Participant Experience, Rewards & Redemption, and Activations.',
      },
      {
        tag: 'Improved',
        text: 'Clarified the six-step Experience Builder flow, permanent QR touchpoint behavior, and how Gamiflow-managed vouchers differ from imported external POS coupon codes.',
      },
      {
        tag: 'Improved',
        text: 'Added explicit plan-availability notes for game formats, analytics refresh cadence, and CSV exports.',
      },
    ],
  },
  {
    id: '2026-12-31-activations-smart-sharing',
    dateIso: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'Streamlined Activations, smart sharing & reward assignment',
    summary:
      'Made day-to-day location and channel management clearer for merchants running physical QR touchpoints and digital promotions.',
    changes: [
      {
        tag: 'Improved',
        text: 'Unified location and channel management under Activations with cleaner dashboard hierarchy and clearer live-experience indicators.',
      },
      {
        tag: 'New',
        text: 'Smart share links fall back automatically to the permanent campaign link when a branded player domain is unavailable. Custom player domains require a paid add-on and DNS verification.',
      },
      {
        tag: 'Improved',
        text: 'Simplified assigning reusable reward definitions to participating Activations with clearer availability status.',
      },
    ],
  },
  {
    id: '2026-12-31-published-plans-and-identity',
    dateIso: '2026-12-31',
    dateLabel: 'December 31, 2026',
    title: 'Published recurring plans & refreshed Gamiflow identity',
    summary:
      'Introduced dynamic recurring plan presentation alongside updated branding and clearer privacy and support documentation.',
    changes: [
      {
        tag: 'New',
        text: 'Published recurring subscription plans directly on gamiflow.com with monthly and annual comparison views and prefilled plan inquiry email drafts.',
      },
      {
        tag: 'Improved',
        text: 'Rolled out refreshed Gamiflow wordmark, symbol, favicon suite, and social sharing previews across public pages.',
      },
      {
        tag: 'Improved',
        text: 'Clarified optional consent-aware form timing (before-play on eligible flows; after-play only on supported formats) and reviewed CSV coupon import behavior.',
      },
    ],
  },
  {
    id: '2026-12-27-interactive-demo-library',
    dateIso: '2026-12-27',
    dateLabel: 'December 27, 2026',
    title: '15 interactive browser-only demos & refined preview experience',
    summary:
      'Expanded the public library so teams can experience Gamiflow formats directly in the browser with no sign-up or live reward issuance.',
    changes: [
      {
        tag: 'New',
        text: 'Added 15 playable browser-only demos spanning arcade, luck, puzzle, quiz, interactive, and seasonal collections — isolated with zero live customer data.',
      },
      {
        tag: 'New',
        text: 'Introduced mobile and desktop viewport toggles, brand theme preset switching, and simulated outcome previews inside the modal player.',
      },
      {
        tag: 'Fixed',
        text: 'Improved keyboard focus restoration when closing previews, dark-theme contrast, and clean resource teardown when switching demos.',
      },
    ],
  },
];

