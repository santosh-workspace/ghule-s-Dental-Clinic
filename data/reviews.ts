import type { Review } from "@/types/review";

/**
 * Patient reviews.
 *
 * IMPORTANT — honesty policy (Content Rules): only add GENUINE, verifiable
 * reviews here. Do NOT invent names, photos, or ratings — fabricated
 * testimonials mislead patients and are prohibited by consumer-protection law
 * in India (Consumer Protection Act / CCPA guidelines on fake reviews) and
 * elsewhere. When this array has real reviews, the Reviews section renders a
 * testimonial grid automatically and AggregateRating schema can be enabled.
 *
 * Shape to copy from the clinic's real Google reviews:
 *   { name: "Real Patient Name", rating: 5, text: "Their actual words…", date: "2025-06-01" }
 */
export const reviews: Review[] = [];
