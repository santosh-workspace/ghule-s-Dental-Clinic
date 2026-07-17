import { site } from "@/constants/site";
import { reviews, sampleReviews, reviewSummary } from "@/data/reviews";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItemClient } from "@/components/animations/StaggerItemClient";
import { Reveal } from "@/components/animations/Reveal";
import { Star, ExternalLink } from "lucide-react";

/**
 * Reviews Section — premium testimonial layout with a rating summary banner,
 * Google branding, and a stagger-revealed grid with hover elevation.
 *
 * Honesty: `reviews` (real, schema-backed) is empty, so this shows clearly
 * labeled SAMPLE reviews for design preview only. No review schema is emitted
 * for samples. Replace with verified Google reviews before launch.
 */
export function ReviewsSection() {
  const usingSamples = reviews.length === 0;
  const list = usingSamples ? sampleReviews : reviews;
  const count = usingSamples ? reviewSummary.count : reviews.length;
  const average = usingSamples
    ? reviewSummary.average
    : reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <Section id="reviews">
      {/* Rating summary banner */}
      <Reveal className="mb-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-primary-50/50 p-8 text-center shadow-sm md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-4">
            <GoogleG className="h-10 w-10" />
            <div className="flex flex-col">
              <span className="text-body-sm font-semibold uppercase tracking-wide text-primary-700">
                Patient Reviews
              </span>
              <span className="text-h4 text-neutral-900">Rated Excellent on Google</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex flex-col items-center">
              <span className="text-display leading-none font-extrabold text-primary-600">
                {average.toFixed(1)}
              </span>
              <div className="mt-1 flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <span className="mt-1 text-caption text-neutral-500">{count} reviews</span>
            </div>
            <Button href={site.maps.googleBusinessProfile} external size="md">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Review us
            </Button>
          </div>
        </div>
      </Reveal>

      {/* Testimonials grid — stagger reveal + hover elevation */}
      <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((r, i) => (
          <StaggerItemClient key={i}>
            <ReviewCard review={r} />
          </StaggerItemClient>
        ))}
      </StaggerGroup>

      <Reveal className="mt-10 flex flex-col items-center gap-3">
        <Button href={site.maps.googleBusinessProfile} external variant="secondary" size="lg">
          <ExternalLink className="h-5 w-5" aria-hidden="true" />
          Read all reviews on Google
        </Button>
        {usingSamples && (
          <p className="text-caption text-neutral-400">
            Sample reviews shown for layout preview — replace with your verified Google reviews before launch.
          </p>
        )}
      </Reveal>
    </Section>
  );
}

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.2-2.2H12v4.1h6.6c-.1 1.1-.9 2.7-2.5 3.8l3.6 2.8c2.1-2 3.3-5 3.3-8.5z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.8-3c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.9-5.1l-3.9 3C3.2 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.1 14.2c-.25-.7-.4-1.5-.4-2.2s.15-1.5.4-2.2l-3.9-3C.5 8.3 0 10.1 0 12s.5 3.7 1.2 5.3l3.9-3.1z" />
      <path fill="#EA4335" d="M12 4.7c1.8 0 3.4.6 4.7 1.8l3.4-3.3C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l3.9 3.1C6.1 6.8 8.8 4.7 12 4.7z" />
    </svg>
  );
}
