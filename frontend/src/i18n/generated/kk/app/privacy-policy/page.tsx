import { LegalPage, type LegalPageProps } from "@/i18n/generated/kk/features/legal/legal-page";

export const metadata = {
  title: "Құпиялық және дербес деректерді өңдеу саясаты",
  robots: { index: false }, alternates: localizedAlternates("/privacy-policy", "ru") };

export default function Page(props: LegalPageProps) {
  return <LegalPage slug="privacy-policy" {...props} />;
}

import { localizedAlternates } from "@/i18n/metadata";
