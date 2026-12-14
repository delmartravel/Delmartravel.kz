import { ContactsPage } from "@/i18n/generated/kk/features/company/index";

export const metadata = { title: "Байланыс", alternates: localizedAlternates("/pages/contacts", "ru") };

export default function Page() {
  return <ContactsPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
