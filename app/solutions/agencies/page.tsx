import type { Metadata } from 'next';
import { SolutionPageShell } from '@/components/SolutionPageShell';
import { getSolutionBySlug } from '@/lib/solutions';

const solution = getSolutionBySlug('agencies');

export const metadata: Metadata = {
  title: solution.metaTitle,
  description: solution.metaDescription,
  alternates: { canonical: `/solutions/${solution.slug}` },
  openGraph: {
    title: solution.metaTitle,
    description: solution.metaDescription,
    url: `https://gamiflow.com/solutions/${solution.slug}`,
  },
};

export default function AgenciesSolutionPage() {
  return <SolutionPageShell solution={solution} />;
}
