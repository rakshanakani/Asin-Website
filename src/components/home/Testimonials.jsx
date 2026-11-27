import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Marcus J.',
    location: 'Brooklyn, NY',
    quote:
      'The quality on these hoodies is insane for the price. I've copped three so far and every single one fits like it was tailored. WearVibe is the only brand I trust for everyday streetwear.',
    rating: 5,
    avatar: 'MJ',
  },
  {
    id: 2,
    name: 'Priya K.',
    location: 'Los Angeles, CA',
    quote:
      'Finally a brand that actually gets the oversized fit right without looking sloppy. The fabric weight, the stitching — everything feels premium. Shipping was fast and the packaging was 🔥.',
    rating: 5,
    avatar: 'PK',
  },
  {
    id: 3,
    name: 'Darnell T.',
    location: 'Atlanta, GA',
    quote:
      'Ordered a pair of jeans and a graphic tee for a festival and got non-stop compliments. The colors haven't faded after multiple washes either. Definitely my go-to for statement pieces.',
    rating: 4,
    avatar: 'DT',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          xmlns="http://www.w3.org/2000/svg"
          className={`w-5 h-5 ${star <= rating ? 'text-brand-orange' : 'text-brand-gray-300'}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-brand-white" aria-labelledby="testimonials-heading">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            id="testimonials-heading"
            className="section-title font-heading text-3xl sm:text-4xl font-bold text-brand-black"
          >
            What Our Community Says
          </h2>
          <p className="mt-3 text-brand-gray-600 font-body text-lg max-w-lg mx-auto">
            Real people. Real style. See why thousands trust WearVibe for their everyday fits.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative flex flex-col bg-brand-offwhite border border-brand-gray-200 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Quote icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-brand-orange/30 mb-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
              </svg>

              {/* Stars */}
              <StarRating rating={testimonial.rating} />

              {/* Quote */}
              <blockquote className="mt-4 flex-1">
                <p className="text-brand-gray-700 font-body text-base leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-brand-gray-200">
                <div
                  className="w-10 h-10 rounded-full bg-brand-black text-brand-orange flex items-center justify-center text-sm font-heading font-bold"
                  aria-hidden="true"
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-heading font-semibold text-brand-black">
                    {testimonial.name}
                  </p>
                  <p className="text-xs font-body text-brand-gray-500">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
