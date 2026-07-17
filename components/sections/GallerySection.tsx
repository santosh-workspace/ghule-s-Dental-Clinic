import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItemClient } from "@/components/animations/StaggerItemClient";
import { Reveal } from "@/components/animations/Reveal";
import { DentalArt, type ArtName } from "@/components/illustrations/DentalArt";
import { Plus } from "lucide-react";

/**
 * Gallery Section — premium illustrated tiles (original brand illustrations, not
 * stock photos, so nothing misrepresents the clinic). Hover follows the Gallery
 * spec: Image Zoom → Overlay Fade → Caption Reveal → Icon Fade. Drop real photos
 * into /public/images and swap DentalArt for <ImageFade> when available.
 */
const tiles: { art: ArtName; caption: string }[] = [
  { art: "smile", caption: "Healthy Smiles" },
  { art: "care", caption: "Gentle Care" },
  { art: "chair", caption: "Comfortable Visits" },
  { art: "shield", caption: "Safe & Hygienic" },
  { art: "cleaning", caption: "Professional Cleaning" },
  { art: "tools", caption: "Expert Treatment" },
];

export function GallerySection() {
  return (
    <Section id="gallery" surface>
      <Reveal className="mb-12">
        <SectionHeading
          eyebrow="Gallery"
          title="A calm, welcoming space"
          subtitle="Illustrated for now — real clinic photos coming soon. Visit us to experience our friendly environment first-hand."
        />
      </Reveal>
      <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {tiles.map((t, i) => (
          <StaggerItemClient key={i}>
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <DentalArt
                name={t.art}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              {/* Overlay fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-primary-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
              {/* Icon fade */}
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-primary-700 opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden="true">
                <Plus className="h-5 w-5" />
              </span>
              {/* Caption reveal */}
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-body-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {t.caption}
              </figcaption>
            </figure>
          </StaggerItemClient>
        ))}
      </StaggerGroup>
    </Section>
  );
}
