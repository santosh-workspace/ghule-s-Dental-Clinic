import { Icon } from "@/components/ui/Icon";
import { DentalArt, type ArtName } from "@/components/illustrations/DentalArt";

/** FeatureCard — Icon + Title + Description (Why Choose Us / Technology).
 * Enhanced: hover lift + shadow, icon micro-interaction (scale + ≤5° rotate),
 * optional illustration band (technology/equipment visuals). Props unchanged
 * aside from an optional `art`. All hover is CSS (reduced-motion safe). */
export function FeatureCard({
  icon,
  title,
  description,
  art,
}: {
  icon: string;
  title: string;
  description: string;
  art?: ArtName;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-neutral-0 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-lg">
      {art && (
        <div className="h-28 w-full overflow-hidden">
          <DentalArt
            name={art}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-50 text-accent-700 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        <h3 className="text-h5">{title}</h3>
        <p className="text-body-sm text-neutral-600">{description}</p>
      </div>
    </div>
  );
}
