import React from 'react';
import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/restaurantData';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-b border-[#1F1A17]/8 bg-[#F3ECE1] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1F1A17]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              Guest Impressions · Sample Demo Content
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Notes from the Table
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#5B5149]">
            The testimonials below are illustrative sample reviews included for portfolio
            demonstration purposes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-sm border border-[#1F1A17]/10 bg-[#FAF6F0] p-7"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#6E1D2A]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#6E1D2A] text-[#6E1D2A]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 font-serif text-lg leading-relaxed italic text-[#1F1A17]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#1F1A17]/10 pt-4">
                <p className="text-sm font-medium text-[#1F1A17]">{review.guestName}</p>
                <p className="mt-0.5 text-xs text-[#5B5149]">
                  {review.occasion} · {review.dishMentioned}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
