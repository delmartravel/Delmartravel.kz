import { LegalPage, type LegalPageProps } from "@/i18n/generated/kk/features/legal/legal-page";

export const metadata = { title: "Компания деректемелері", alternates: localizedAlternates("/company-details", "ru") };

export default function Page(props: LegalPageProps) {
  return <LegalPage slug="company-details" {...props} />;
}

import { localizedAlternates } from "@/i18n/metadata";
