import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

/** FeatureCard — Icon + Title + Description (used for Why Choose Us / Technology). */
export function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-50 text-accent-700">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <h3 className="text-h5">{title}</h3>
      <p className="text-body-sm text-neutral-600">{description}</p>
    </Card>
  );
}
