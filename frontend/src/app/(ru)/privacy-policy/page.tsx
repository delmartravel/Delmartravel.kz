import { LegalPage, type LegalPageProps } from "@/features/legal/legal-page";

export const metadata = {
  title: "Политика конфиденциальности и обработки персональных данных",
  robots: { index: false }, alternates: localizedAlternates("/privacy-policy", "ru") };

export default function Page(props: LegalPageProps) {
  return <LegalPage slug="privacy-policy" {...props} />;
}

import { localizedAlternates } from "@/i18n/metadata";
