import { LegalPage, type LegalPageProps } from "@/i18n/generated/kk/features/legal/legal-page";

export const metadata = { title: "Пайдаланушы келісімі", robots: { index: false }, alternates: localizedAlternates("/terms", "ru") };

export default function Page(props: LegalPageProps) {
  return <LegalPage slug="terms" {...props} />;
}

import { localizedAlternates } from "@/i18n/metadata";
