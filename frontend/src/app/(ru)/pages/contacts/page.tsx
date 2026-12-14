import { ContactsPage } from "@/features/company";

export const metadata = { title: "Контакты", alternates: localizedAlternates("/pages/contacts", "ru") };

export default function Page() {
  return <ContactsPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
