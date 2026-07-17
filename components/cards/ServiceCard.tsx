import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types/service";

/** ServiceCard — Icon + Title + Description + CTA + hover (Card System spec). */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card interactive className="group flex h-full flex-col gap-4">
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <h3 className="text-h4">{service.title}</h3>
      <p className="flex-1 text-body-sm text-neutral-600">{service.short}</p>
      <Link
        href={`/services#${service.slug}`}
        className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-primary-700"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </Card>
  );
}
