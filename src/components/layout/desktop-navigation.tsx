"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NavigationDropdown } from "@/components/layout/navigation-dropdown";
import { Button } from "@/components/ui/button";
import {
  applyNowLink,
  isNavigationItemActive,
  mainNavigationLinks,
  requestServiceLink,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

/**
 * The header's second row on large screens: the main links, lined up with
 * the logo above them. Smaller screens use the menu button instead.
 */
export function DesktopNavigation() {
  const currentPath = usePathname();

  return (
    <nav aria-label="Main" className="hidden xl:block">
      {/* -ml-3 cancels the first link's padding so its text lines up with the logo. */}
      <ul className="-ml-3 flex items-center gap-4">
        {mainNavigationLinks.map((link) => {
          const isActive = isNavigationItemActive(currentPath, link);
          if (link.children) {
            return (
              <NavigationDropdown
                key={link.href}
                item={link}
                currentPath={currentPath}
                isActive={isActive}
              />
            );
          }
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-sm px-3 py-2 text-base font-medium text-navy-100 transition-colors hover:text-gold-300",
                  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform",
                  isActive && "text-gold-300 after:scale-x-100",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Request Service and Apply Now, at the right of the header's top row on large screens. */
export function DesktopHeaderButtons() {
  return (
    <div className="hidden items-center gap-3 xl:flex">
      <Button asChild variant="accent" size="lg">
        <Link href={requestServiceLink.href}>{requestServiceLink.label}</Link>
      </Button>
      <Button asChild variant="outlineOnDark" size="lg">
        <Link href={applyNowLink.href}>{applyNowLink.label}</Link>
      </Button>
    </div>
  );
}
