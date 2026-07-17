import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItemClient } from "@/components/animations/StaggerItemClient";
import { Reveal } from "@/components/animations/Reveal";
import { Smile } from "lucide-react";

/**
 * Gallery Section — the client hasn't supplied clinic photos yet, so this
 * renders tasteful branded placeholders (documented default) rather than
 * fabricated/stock imagery. Drop real images into /public/images and map them
 * here when available.
 */
const placeholders = Array.from({ length: 6 });

export function GallerySection() {
  return (
    <Section id="gallery" surface>
      <Reveal className="mb-12">
        <SectionHeading
          eyebrow="Gallery"
          title="A calm, welcoming space"
          subtitle="Clinic photos coming soon. In the meantime, visit us to experience our friendly environment first-hand."
        />
      </Reveal>
      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {placeholders.map((_, i) => (
          <StaggerItemClient key={i}>
            <div className="grid aspect-[4/3] place-items-center rounded-xl border border-neutral-200 bg-gradient-to-br from-primary-50 to-secondary-50 text-primary-300">
              <Smile className="h-10 w-10" aria-hidden="true" />
              <span className="sr-only">Clinic photo placeholder</span>
            </div>
          </StaggerItemClient>
        ))}
      </StaggerGroup>
    </Section>
  );
}
