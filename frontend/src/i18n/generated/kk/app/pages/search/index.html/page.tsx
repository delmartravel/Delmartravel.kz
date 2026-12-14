import { SearchPage } from "@/i18n/generated/kk/features/search/components/search-page";

export const metadata = { title: "Тур іздеу", alternates: localizedAlternates("/pages/search", "ru") };

export default function Page() {
  return <SearchPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
