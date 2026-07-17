import { site } from "@/constants/site";
import { reviews } from "@/data/reviews";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItemClient } from "@/components/animations/StaggerItemClient";
import { Reveal } from "@/components/animations/Reveal";
import { Star, ExternalLink } from "lucide-react";

/**
 * Reviews Section.
 * - If genuine reviews exist in data/reviews.ts, a testimonial grid renders.
 * - Otherwise (current state), a premium Google-reviews card invites patients
 *   to read/leave real reviews. No testimonials are fabricated (Content Rules).
 */
export function ReviewsSection() {
  const hasReviews = reviews.length > 0;

  return (
    <Section id="reviews">
      {hasReviews ? (
        <>
          <Reveal className="mb-12">
            <SectionHeading eyebrow="Patient Reviews" title="What our patients say" />
          </Reveal>
          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <StaggerItemClient key={i}>
                <ReviewCard review={r} />
              </StaggerItemClient>
            ))}
          </StaggerGroup>
          <Reveal className="mt-10 flex justify-center">
            <Button href={site.maps.googleBusinessProfile} external size="lg">
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
              Read more on Google
            </Button>
          </Reveal>
        </>
      ) : (
        <Reveal>
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-primary-50/60 p-10 text-center shadow-sm">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary-100/50 blur-3xl" aria-hidden="true" />
            {/* Google badge */}
            <span className="relative inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 shadow-sm">
              <GoogleG className="h-5 w-5" />
              <span className="text-body-sm font-semibold text-neutral-700">Google Reviews</span>
            </span>
            <div className="relative flex gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-accent-400 text-accent-400" />
              ))}
            </div>
            <SectionHeading
              eyebrow="Patient Reviews"
              title="Hear from our patients on Google"
              subtitle="We're grateful for the trust our patients place in us. Read genuine reviews or share your own experience on our Google profile."
            />
            <Button href={site.maps.googleBusinessProfile} external size="lg" className="relative">
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
              View Google Reviews
            </Button>
          </div>
        </Reveal>
      )}
    </Section>
  );
}

/** Google "G" mark (brand colors — not part of the site palette, used only for
 *  the Google attribution badge). */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.2-2.2H12v4.1h6.6c-.1 1.1-.9 2.7-2.5 3.8l-.02.15 3.6 2.8.25.02c2.3-2.1 3.6-5.2 3.6-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.8-3c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.9-5.1l-.14.01-3.7 2.9-.05.14C3.2 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.1 14.2c-.25-.7-.4-1.5-.4-2.2s.15-1.5.4-2.2l-.01-.15-3.75-2.9-.12.06C.5 8.3 0 10.1 0 12s.5 3.7 1.2 5.3l3.9-3.1z" />
      <path fill="#EA4335" d="M12 4.7c2.3 0 3.8 1 4.7 1.8l3.4-3.3C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l3.9 3.1C6.1 6.8 8.8 4.7 12 4.7z" />
    </svg>
  );
}
