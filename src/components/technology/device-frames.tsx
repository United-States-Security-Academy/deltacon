import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A screenshot shown inside a simple browser window. */
export function BrowserFrame({
  image,
  altText,
  address,
  sizes,
  className,
}: {
  image: StaticImageData;
  altText: string;
  /** Text in the address bar, e.g. "DeltaGuard · Dashboard". */
  address: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-navy-975 shadow-2xl shadow-navy-975/40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-white/10 bg-navy-950 px-4 py-3"
      >
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-gold-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <span className="flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center text-xs text-navy-200">
          {address}
        </span>
      </div>
      <Image
        src={image}
        alt={altText}
        sizes={sizes}
        placeholder="blur"
        className="h-auto w-full"
      />
    </figure>
  );
}

/** A phone outline; children fill the screen. */
export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[2.75rem] border border-white/15 bg-navy-975 p-2.5 shadow-2xl ring-1 shadow-navy-975/60 ring-gold-500/20",
        className,
      )}
    >
      <div className="relative aspect-[780/1600] overflow-hidden rounded-[2.2rem] bg-navy-950">
        {children}
      </div>
    </div>
  );
}
