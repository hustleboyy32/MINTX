import Link from "next/link";

type LogoProps = {
  inverse?: boolean;
  className?: string;
  size?: "default" | "header";
  linked?: boolean;
};

export function Logo({
  inverse = false,
  className = "",
  size = "default",
  linked = true,
}: LogoProps) {
  const sizeClass =
    size === "header"
      ? "text-[1.375rem] leading-none sm:text-[1.625rem] md:text-[1.875rem] tracking-[0.2em]"
      : "text-xl sm:text-2xl leading-none tracking-[0.16em]";

  const main = inverse ? "text-mintx-white" : "text-mintx-black";
  const lift = inverse ? "drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]" : "";

  const body = (
    <>
      <span className={main}>MINT</span>
      <span className="text-mintx-accent">X</span>
    </>
  );

  const classNames = `relative z-[1] inline-flex items-center font-bold uppercase ${sizeClass} ${lift} ${className}`;

  if (!linked) {
    return <span className={classNames}>{body}</span>;
  }

  return (
    <Link
      href="/"
      prefetch
      className={`${classNames} touch-manipulation`}
      aria-label="MINTX inicio"
    >
      {body}
    </Link>
  );
}