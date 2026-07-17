import { site } from "@/constants/site";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { Star, ExternalLink } from "lucide-react";

/**
 * Reviews Section — NO reviews were supplied, and Content Rules forbid
 * fabricating them. Instead of fake testimonials, this invites patients to
 * read/leave genuine reviews on the clinic's Google profile. Replace with a
 * real ReviewCard list once verifiable reviews are available.
 */
export function ReviewsSection() {
  return (
    <Section id="reviews">
      <Reveal>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-primary-50/50 p-10 text-center shadow-sm">
          <div className="flex gap-1" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-accent-400 text-accent-400" />
            ))}
          </div>
          <SectionHeading
            eyebrow="Patient Reviews"
            title="Hear from our patients on Google"
            subtitle="We're grateful for the trust our patients place in us. Read genuine reviews or share your own experience on our Google profile."
          />
          <Button href={site.maps.googleBusinessProfile} external size="lg">
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
            View Google Reviews
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
