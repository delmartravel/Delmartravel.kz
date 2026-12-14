import Page, { metadata as originalMetadata } from "@/i18n/generated/kk/app/terms/page";
import { localizedAlternates } from "@/i18n/metadata";
export const metadata = { ...originalMetadata, alternates: localizedAlternates("/terms", "kk") };
export default function KazakhPage() { return <Page searchParams={Promise.resolve({ lang: "kk" })} />; }
