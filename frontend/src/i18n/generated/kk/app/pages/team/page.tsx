import { TeamPage } from "@/i18n/generated/kk/features/company/index";

export const metadata = { title: "Біздің команда", alternates: localizedAlternates("/pages/team", "ru") };

export default function Page() {
  return <TeamPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
