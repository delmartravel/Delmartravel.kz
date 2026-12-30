const photos = [
  { region: "Belek", author: "Mikhail Nilov / Pexels", file: "https://www.pexels.com/photo/aerial-view-of-body-of-water-8413807/", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" },
  { region: "Antalya", author: "zolakoma", file: "https://commons.wikimedia.org/wiki/File:Antalya_Harbour.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  { region: "Kemer", author: "Arif Gündüz / Pexels", file: "https://www.pexels.com/photo/aerial-view-of-kemer-coastline-in-antalya-turkiye-29512589/", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" },
  { region: "Side", author: "Exocetus", file: "https://commons.wikimedia.org/wiki/File:Temple_of_Apollo_Side_Antalya_Turkey.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { region: "Alanya", author: "Julian Lupyan", file: "https://commons.wikimedia.org/wiki/File:Kleopatra_Beach,_Alanya,_T%C3%BCrkiye.jpg", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  { region: "Bodrum", author: "Aminlakestani", file: "https://commons.wikimedia.org/wiki/File:Bodrum-_home.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

export function TurkeyPhotoCredits({ kk = false }: { kk?: boolean }) {
  return <p style={{ padding: "12px var(--page-gutter)", margin: 0, fontSize: "11px", lineHeight: 1.6 }}>
    {kk ? "Түркия өңірлерінің суреттері (өлшемі өзгертілген): " : "Фото регионов Турции (изменён размер): "}
    {photos.map((photo, index) => <span key={photo.region}>
      {index > 0 ? "; " : ""}<a href={photo.file} target="_blank" rel="noopener noreferrer">{photo.region}: {photo.author}</a>{" "}(<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>)
    </span>)}.
  </p>;
}
