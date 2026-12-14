import { generateMetadata as originalMetadata } from "@/i18n/generated/kk/app/pages/[country]/page";
import { localizedAlternates } from "@/i18n/metadata";
export { default, generateStaticParams } from "@/i18n/generated/kk/app/pages/[country]/page";
export async function generateMetadata(props: Parameters<typeof originalMetadata>[0]) {
  const { country } = await props.params;
  return { ...await originalMetadata(props), alternates: localizedAlternates(`/pages/${country}`, "kk") };
}
