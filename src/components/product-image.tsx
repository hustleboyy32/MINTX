"use client";

import Image from "next/image";
import { useState } from "react";

const PLACEHOLDER = "/products/tee-1.svg";

type ProductImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function ProductImage({
  src,
  alt,
  fill = true,
  priority,
  sizes,
  className = "",
}: ProductImageProps) {
  const [current, setCurrent] = useState(src);
  const isLocal = current.startsWith("/");

  function onError() {
    if (current === PLACEHOLDER) return;
    setCurrent(PLACEHOLDER);
  }

  return (
    <Image
      src={current}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      className={className}
      unoptimized={isLocal && current.endsWith(".svg")}
      onError={onError}
    />
  );
}