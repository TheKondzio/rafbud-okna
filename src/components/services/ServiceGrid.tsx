import type { Service } from "@/types";
import { cn } from "@/lib/cn";
import { ServiceTile } from "@/components/services/ServiceTile";

/** featured: dwa pierwsze kafle są większe (układ 2 + 3 + 3 na stronie głównej). */
export function ServiceGrid({ services, featured = false, headingAs }: { services: Service[]; featured?: boolean; headingAs?: "h2" | "h3" }) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", featured ? "lg:grid-cols-6" : "lg:grid-cols-3")}>
      {services.map((s, i) => (
        <div key={s.slug} className={cn("grid", featured && (i < 2 ? "lg:col-span-3" : "lg:col-span-2"))}>
          <ServiceTile service={s} headingAs={headingAs} large={featured && i < 2} />
        </div>
      ))}
    </div>
  );
}
