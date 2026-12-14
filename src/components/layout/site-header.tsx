import { CompanyLogo } from "@/components/layout/company-logo";
import {
  DesktopHeaderButtons,
  DesktopNavigation,
} from "@/components/layout/desktop-navigation";
import { MobileNavigationMenu } from "@/components/layout/mobile-navigation-menu";
import { StickyHeaderFrame } from "@/components/layout/sticky-header-frame";

export function SiteHeader() {
  return (
    <>
      {/*
        The header sticks to the top of the page. Once the page is scrolled,
        it becomes slimmer with a deeper shadow. Solid deep navy with fine
        gold pinstripes and a gold line along the bottom.

        Large screens have two rows: the logo and the Request Service / Apply
        Now buttons on top, then the main links below a thin divider. Smaller
        screens keep one row with the menu button.
      */}
      <StickyHeaderFrame className="group/header sticky top-0 z-40 bg-navy-975 navbar-stripes shadow-lg shadow-black/30 transition-shadow duration-300 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-gold-500/70 after:to-transparent data-[scrolled=true]:shadow-xl data-[scrolled=true]:shadow-black/50">
        <div className="page-container flex h-24 items-center justify-between gap-3 transition-[height] duration-300 group-data-[scrolled=true]/header:h-20 sm:h-24 sm:gap-6 sm:group-data-[scrolled=true]/header:h-20 lg:h-[6.5rem] lg:group-data-[scrolled=true]/header:h-20 xl:group-data-[scrolled=true]/header:h-[4.5rem]">
          <CompanyLogo
            size="header"
            className="origin-left transition-[scale] duration-300 group-data-[scrolled=true]/header:scale-[0.82] xl:group-data-[scrolled=true]/header:scale-[0.72]"
          />
          <DesktopHeaderButtons />
          <MobileNavigationMenu />
        </div>
        <div className="page-container hidden xl:block">
          <div className="flex h-14 items-center border-t border-white/10 transition-[height] duration-300 group-data-[scrolled=true]/header:h-12">
            <DesktopNavigation />
          </div>
        </div>
      </StickyHeaderFrame>
    </>
  );
}
