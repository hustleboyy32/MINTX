import { formatArsApproxFromUsd, formatUsd } from "@/lib/currency";

type ProductPriceProps = {
  priceUsd: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: { usd: "text-sm font-bold", ars: "text-xs" },
  md: { usd: "text-sm font-bold", ars: "text-xs" },
  lg: { usd: "text-2xl sm:text-3xl font-bold", ars: "text-sm" },
};

export function ProductPrice({
  priceUsd,
  size = "md",
  className = "",
}: ProductPriceProps) {
  const s = sizeClasses[size];
  return (
    <div className={`tabular-nums ${className}`}>
      <p className={`${s.usd} text-mintx-black`}>{formatUsd(priceUsd)}</p>
      <p className={`${s.ars} text-mintx-text-muted mt-0.5`}>
        {formatArsApproxFromUsd(priceUsd)}
      </p>
    </div>
  );
}