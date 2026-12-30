import { redirect } from "next/navigation";
export { generateStaticParams } from "@/i18n/generated/kk/app/pages/[country]/page";

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  redirect(`/kk/pages/${(await params).country}`);
}
