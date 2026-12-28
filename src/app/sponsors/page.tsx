import type { Metadata } from "next";
import { getSponsors, getSiteSettings } from "@/lib/content";
import SponsorsGrid from "@/components/modules/SponsorsGrid";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Sponsors — CompEngSoc",
  description:
    "The organisations powering UNSW's Computer Engineering Society.",
};

export default async function SponsorsPage() {
  const [sponsors, settings] = await Promise.all([getSponsors(), getSiteSettings()]);
  return (
    <main>
      <PageHeader title="Sponsors" />
      <SponsorsGrid sponsors={sponsors} contactEmail={settings?.contactEmail ?? null} />
    </main>
  );
}
