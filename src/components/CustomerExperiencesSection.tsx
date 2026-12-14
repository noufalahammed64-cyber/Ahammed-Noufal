import {CheckCircle2, Star, X} from 'lucide-react';
import React, {useState} from 'react';
import {useRestaurant} from '../context/RestaurantContext';

export function CustomerExperiencesSection() {
  const {approvedReviews, submitGuestReview} = useRestaurant();
  const [modalOpen, setModalOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [visitContext, setVisitContext] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      await submitGuestReview({
        guestName,
        visitContext,
        rating,
        comment,
      });
      setSubmitted(true);
      setGuestName('');
      setVisitContext('');
      setComment('');
      setRating(5);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to submit your reflection right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="experiences"
      className="bg-[#F5F0E6] py-20 lg:py-28 text-[#151614] arabian-lattice-ivory"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#10251F]/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#10251F]/70">
              <span>Customer Experiences</span>
              <span aria-hidden="true" className="text-[#C6A46B]">
                ·
              </span>
              <span lang="ar" dir="rtl" className="font-arabic text-base text-[#10251F]">
                انطباعات ضيوفنا
              </span>
            </div>
            <h2 className="font-display mt-3 text-4xl font-medium leading-tight text-[#10251F] sm:text-5xl">
              Reflections From Our Guests.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setErrorMsg(null);
              setModalOpen(true);
            }}
            className="inline-flex min-h-[44px] items-center justify-center border border-[#10251F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#10251F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#10251F] hover:text-[#F5F0E6]"
          >
            Share Your Experience
          </button>
        </div>

        {approvedReviews.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approvedReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-[#10251F]/15 bg-[#FAF7F0] p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C6A46B]" aria-label={`Rated ${review.rating} out of 5`}>
                    {Array.from({length: 5}).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-[#C6A46B] text-[#C6A46B]' : 'text-[#10251F]/20'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#151614]/85">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#10251F]/10 pt-4 text-xs">
                  <p className="font-semibold uppercase tracking-[0.14em] text-[#10251F]">
                    {review.guestName}
                  </p>
                  {review.visitContext && (
                    <p className="mt-1 text-[#151614]/60">{review.visitContext}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-[#10251F]/15 bg-[#FAF7F0] p-10 sm:p-14 text-center">
            <p lang="ar" dir="rtl" className="font-arabic text-xl text-[#C6A46B]">
              أهلاً وسهلاً بكم في ليالي
            </p>
            <h3 className="font-display mt-2 text-3xl font-medium text-[#10251F]">
              Authentic Guest Voices Only
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#151614]/75">
              LAYALI publishes exclusively verified reflections submitted by guests who have dined
              with us. Share your own evening experience below for review by our hospitality team.
            </p>
          </div>
        )}
      </div>

      {/* Share Experience Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151614]/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg border border-[#C6A46B]/40 bg-[#10251F] p-6 sm:p-8 text-[#F5F0E6]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close guest review form"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[#C6A46B]/30 text-[#F5F0E6] hover:border-[#C6A46B]"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46B]">
              Guestbook Submission
            </p>
            <h3 id="review-modal-title" className="font-display mt-2 text-3xl font-medium">
              Share Your Evening at LAYALI
            </h3>

            {submitted ? (
              <div className="mt-6 border border-[#C6A46B]/30 bg-[#151614]/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#C6A46B]" aria-hidden="true" />
                <p className="font-display mt-3 text-2xl text-[#F5F0E6]">
                  Thank You for Your Reflection
                </p>
                <p className="mt-2 text-sm text-[#D8C8A9]">
                  Your authentic review has been received and awaits approval from our hospitality
                  team before publication.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#C6A46B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151614]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="border border-red-400/50 bg-red-950/50 px-4 py-3 text-xs text-red-200"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 min-h-[44px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3.5 text-sm text-[#F5F0E6] placeholder:text-[#D8C8A9]/40 focus:border-[#C6A46B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-context"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                  >
                    Dining Occasion (Optional)
                  </label>
                  <input
                    id="review-context"
                    type="text"
                    maxLength={80}
                    value={visitContext}
                    onChange={(e) => setVisitContext(e.target.value)}
                    placeholder="e.g., Family Dinner, Evening Mandi"
                    className="mt-1.5 min-h-[44px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3.5 text-sm text-[#F5F0E6] placeholder:text-[#D8C8A9]/40 focus:border-[#C6A46B] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]">
                    Rating
                  </span>
                  <div className="mt-1.5 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5 stars`}
                        className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A46B]/30 bg-[#151614]/60 hover:border-[#C6A46B]"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            value <= rating
                              ? 'fill-[#C6A46B] text-[#C6A46B]'
                              : 'text-[#D8C8A9]/30'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C8A9]"
                  >
                    Your Reflection
                  </label>
                  <textarea
                    id="review-comment"
                    required
                    minLength={10}
                    maxLength={600}
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about your dishes and hospitality experience..."
                    className="mt-1.5 w-full border border-[#C6A46B]/30 bg-[#151614]/80 p-3.5 text-sm text-[#F5F0E6] placeholder:text-[#D8C8A9]/40 focus:border-[#C6A46B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center bg-[#C6A46B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] transition-colors hover:bg-[#D8C8A9] disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Reflection'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
