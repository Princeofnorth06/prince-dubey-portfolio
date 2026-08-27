import { notFound } from "next/navigation";
import { CaseLayout } from "@/components/work/CaseLayout";
import { cases, getCase } from "@/content/cases";
import { caseMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return cases.map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCase(slug);
  if (!study) return {};
  return caseMetadata(study);
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCase(slug);
  if (!study) notFound();

  return (
    <main id="main">
      <CaseLayout study={study} />
    </main>
  );
}
