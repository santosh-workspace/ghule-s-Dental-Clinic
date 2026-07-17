import Image from "next/image";
import { Star } from "lucide-react";
import type { Review } from "@/types/review";

/** ReviewCard — renders a single genuine patient review. Uses an initials
 *  avatar when no photo is provided (no fabricated faces). Hover: lift + shadow. */
export function ReviewCard({ review }: { review: Review }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <figure className="flex h-full flex-col gap-4 rounded-xl border border-neutral-200 bg-neutral-0 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className="flex gap-0.5"
        role="img"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={i < review.rating ? "h-4 w-4 fill-accent-400 text-accent-400" : "h-4 w-4 text-neutral-300"}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="flex-1 text-body-sm text-neutral-600">“{review.text}”</blockquote>
      <figcaption className="flex items-center gap-3">
        {review.avatar ? (
          <span className="relative h-10 w-10 overflow-hidden rounded-full">
            <Image src={review.avatar} alt={review.name} fill sizes="40px" className="object-cover" />
          </span>
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-100 text-caption font-bold text-primary-700" aria-hidden="true">
            {initials}
          </span>
        )}
        <span className="flex flex-col">
          <span className="text-body-sm font-semibold text-neutral-900">{review.name}</span>
          {review.date && <span className="text-caption text-neutral-500">{review.date}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
