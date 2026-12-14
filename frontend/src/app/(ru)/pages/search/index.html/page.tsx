import { SearchPage } from "@/features/search/components/search-page";

export const metadata = { title: "Поиск тура", alternates: localizedAlternates("/pages/search", "ru") };

export default function Page() {
  return <SearchPage />;
}

import { localizedAlternates } from "@/i18n/metadata";
