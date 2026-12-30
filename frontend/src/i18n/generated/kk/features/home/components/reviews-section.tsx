/* eslint-disable @next/next/no-img-element */

import { ReviewLanes } from "@/features/home/components/review-lanes";

import { travelReviews, type TravelReview } from "@/i18n/generated/kk/features/home/data/reviews";

function ReviewCard({ review }: { review: TravelReview }) {
  return (
    <article className="travel-review-card">
      <div className="travel-review-card__rating"><span aria-hidden="true">★★★★★</span><strong>2ГИС</strong></div>
      {review.image ? (
        <img
          className="travel-review-card__media"
          src={review.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <div className="travel-review-card__head">
        <strong>{review.name}</strong>
        <span>{review.destination}</span>
      </div>
      <p>{review.text}</p>
      <a className="travel-review-card__source" href={review.sourceUrl} target="_blank" rel="noopener noreferrer">{"2ГИС-тегі пікір "}</a>
    </article>
  );
}

export function Reviews() {
  const midpoint = Math.ceil(travelReviews.length / 2);
  const firstRow = travelReviews.slice(0, midpoint);
  const secondRow = travelReviews.slice(midpoint);

  return (
    <section id="reviews" className="reviews-marquee-section">
      <header className="reviews-marquee-section__head">
        <h2>{"Бізді таңдайды"}<br />{"және қайта оралады."}</h2>
        <p>{"Del Mar Travel туристерінің оқиғалары"}</p>
      </header>

      <ReviewLanes pause={"Қозғалысты тоқтату"} resume={"Қозғалысты жалғастыру"}>
        <div className="reviews-marquee reviews-marquee--forward"><div>
          {firstRow.map((review) => <ReviewCard key={`${review.name}-${review.destination}`} review={review} />)}
        </div></div>
        <div className="reviews-marquee reviews-marquee--reverse"><div>
          {secondRow.map((review) => <ReviewCard key={`${review.name}-${review.destination}`} review={review} />)}
        </div></div>
      </ReviewLanes>
    </section>
  );
}
