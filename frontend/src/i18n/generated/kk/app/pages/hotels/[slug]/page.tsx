import { Footer } from "@/i18n/generated/kk/features/home/components/footer";
import { HotelPage, hotelMetadata, type HotelProps } from "@/i18n/generated/kk/features/home/components/hotel-page";

export { generateStaticParams } from "@/i18n/generated/kk/features/home/components/hotel-page";

export function generateMetadata(props: HotelProps) {
  return hotelMetadata(props, "ru");
}

export default function Page(props: HotelProps) {
  return (
    <>
      <HotelPage {...props} language="ru" />
      <Footer />
    </>
  );
}
