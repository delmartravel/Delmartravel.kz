import { LegalPage, type LegalPageProps } from "@/features/legal/legal-page";

export const metadata = { title: "Реквизиты компании", alternates: localizedAlternates("/company-details", "ru") };

export default function Page(props: LegalPageProps) {
  return <LegalPage slug="company-details" {...props} />;
}

import { localizedAlternates } from "@/i18n/metadata";
