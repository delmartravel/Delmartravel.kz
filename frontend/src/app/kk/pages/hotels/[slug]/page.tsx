import { Footer } from "@/i18n/generated/kk/features/home/components/footer";
import { HotelPage, hotelMetadata, type HotelProps } from "@/features/home/components/hotel-page";

export { generateStaticParams } from "@/features/home/components/hotel-page";

export function generateMetadata(props: HotelProps) {
  return hotelMetadata(props, "kk");
}

export default function Page(props: HotelProps) {
  return (
    <>
      <HotelPage {...props} language="kk" />
      <Footer />
    </>
  );
}
