import { CompanyPage } from "@/i18n/generated/kk/features/company/index";

export const metadata = { title: "Біз туралы", alternates: localizedAlternates("/pages/about", "ru") };

export default function Page() {
  return <CompanyPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
