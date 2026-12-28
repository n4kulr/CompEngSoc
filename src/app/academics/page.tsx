import type { Metadata } from "next";
import { getAcademicResources } from "@/lib/content";
import AcademicsGrid from "@/components/modules/AcademicsGrid";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Academics — CompEngSoc",
  description:
    "Peer-maintained resources for UNSW Computer Engineering students.",
};

export default async function AcademicsPage() {
  const resources = await getAcademicResources();
  return (
    <main>
      <PageHeader title="Academics" />
      <AcademicsGrid resources={resources} />
    </main>
  );
}
