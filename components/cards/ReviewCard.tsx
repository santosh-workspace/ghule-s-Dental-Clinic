import Image from "next/image";
import { Star, Quote } from "lucide-react";
import type { Review } from "@/types/review";
import { cn } from "@/lib/utils";

const AVATAR_TONES = [
  "bg-primary-100 text-primary-700",
  "bg-secondary-100 text-secondary-700",
  "bg-accent-100 text-accent-700",
  "bg-primary-600 text-white",
];

/** ReviewCard — premium testimonial card. Initials avatars (no fabricated
 *  faces), star rating, date, hover elevation + glow. */
export function ReviewCard({ review }: { review: Review }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const tone = AVATAR_TONES[review.name.charCodeAt(0) % AVATAR_TONES.length];

  return (
    <figure className="group card-glow relative flex h-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-neutral-0 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200">
      <Quote className="absolute right-5 top-5 h-8 w-8 text-primary-100 transition-colors duration-300 group-hover:text-primary-200" aria-hidden="true" />
      <div className="flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={i < review.rating ? "h-4 w-4 fill-accent-400 text-accent-400" : "h-4 w-4 text-neutral-300"}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="flex-1 text-body-sm leading-relaxed text-neutral-600">“{review.text}”</blockquote>
      <figcaption className="flex items-center gap-3 border-t border-neutral-100 pt-4">
        {review.avatar ? (
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
            <Image src={review.avatar} alt={review.name} fill sizes="40px" className="object-cover" />
          </span>
        ) : (
          <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full text-caption font-bold", tone)} aria-hidden="true">
            {initials}
          </span>
        )}
        <span className="flex flex-col">
          <span className="text-body-sm font-semibold text-neutral-900">{review.name}</span>
          {review.date && <span className="text-caption text-neutral-500">{review.date}</span>}
        </span>
        <GoogleG className="ml-auto h-5 w-5 shrink-0" />
      </figcaption>
    </figure>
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
