import { TeamPage } from "@/features/company";

export const metadata = { title: "Наша команда", alternates: localizedAlternates("/pages/team", "ru") };

export default function Page() {
  return <TeamPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
