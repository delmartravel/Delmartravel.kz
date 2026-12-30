import { redirect } from "next/navigation";
export { generateStaticParams } from "../page";

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  redirect(`/pages/${(await params).country}`);
}
