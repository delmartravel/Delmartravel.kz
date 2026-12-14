import { CompanyPage } from "@/features/company";

export const metadata = { title: "О нас", alternates: localizedAlternates("/pages/about", "ru") };

export default function Page() {
  return <CompanyPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
