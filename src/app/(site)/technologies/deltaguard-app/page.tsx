import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  ChevronDown,
  CircleCheck,
  Clock,
  ClipboardList,
  ExternalLink,
  Eye,
  FileCheck,
  FileExclamationPoint,
  FileText,
  Footprints,
  GraduationCap,
  HeartPulse,
  Layers,
  Lock,
  MapPin,
  Megaphone,
  Navigation,
  Quote,
  Radar,
  Radio,
  Route,
  Scale,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Smartphone,
  TrendingUp,
  TriangleAlert,
  UserCheck,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import deltaguardClockOutImage from "@/assets/technology/deltaguard-clock-out.webp";
import deltaguardDailyActivityReportImage from "@/assets/technology/deltaguard-daily-activity-report.webp";
import deltaguardDashboardImage from "@/assets/technology/deltaguard-dashboard.webp";
import deltaguardMessagesImage from "@/assets/technology/deltaguard-messages.webp";
import deltaguardOfficerHomeImage from "@/assets/technology/deltaguard-officer-home.webp";
import deltaguardWelfareBoardImage from "@/assets/technology/deltaguard-welfare-board.webp";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { SectionHeading } from "@/components/sections/section-heading";
import { UssaLinkedText } from "@/components/sections/ussa-linked-text";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  BrowserFrame,
  PhoneFrame,
} from "@/components/technology/device-frames";
import { Button } from "@/components/ui/button";
import {
  deltaguardApp,
  deltaguardAppName,
  deltaguardAppPath,
} from "@/config/deltaguard-app";
import { requestServiceLink } from "@/config/navigation";
import { ussaAcademyWebsiteUrl } from "@/config/training-courses";
import { createPageMetadata } from "@/lib/seo/page-metadata";
import { buildFaqPageData } from "@/lib/seo/structured-data";

// Title and description come from config/search-metadata.ts.
export const metadata = createPageMetadata({
  title: deltaguardApp.hero.title,
  description: deltaguardApp.hero.lead,
  path: deltaguardAppPath,
});

const featureIcons: Record<string, LucideIcon> = {
  "GPS Geolocation and Officer Tracking": MapPin,
  "Geofencing and Virtual Perimeter Management": ScanLine,
  "GPS Breadcrumb Tracking": Footprints,
  "Digital Guard Tour and Patrol Verification": Route,
  "SOS Emergency Panic Button": Siren,
  "Officer Safety Check and Lone-Worker Monitoring": HeartPulse,
  "Intelligent Workforce Scheduling": CalendarClock,
  "GPS-Enabled Clock-In and Clock-Out": Clock,
  "Digital Incident Reporting": FileExclamationPoint,
  "Electronic Daily Activity Reports (DARs)": ClipboardList,
  "Digital Employee Onboarding": UserPlus,
  "Continuing Education and Professional Development": GraduationCap,
};

const stageIcons: LucideIcon[] = [
  Eye,
  ShieldCheck,
  Megaphone,
  Radio,
  FileText,
  GraduationCap,
];

const benefitIcons: Record<string, LucideIcon> = {
  "Greater Transparency": Eye,
  "Enhanced Accountability": UserCheck,
  "Improved Emergency Responsiveness": Siren,
  "Improved Risk Management": ShieldAlert,
  "Better Contract Compliance": FileCheck,
  "Reduced Administrative Burden": Layers,
  "Improved Officer Safety": HeartPulse,
  "Scalable Security Management": Building2,
  "Greater Return on Security Investment": TrendingUp,
};

const introductionPillarIcons: LucideIcon[] = [UserCheck, Smartphone, Radar];

/** The officer app screens the phone cycles through, with their captions. */
const appScreens = [
  {
    image: deltaguardClockOutImage,
    caption: "GPS-Enabled Clock-In and Clock-Out",
    altText:
      "DeltaGuard officer app: an on-duty shift card for 06:00–18:00 in Houston with a large Clock Out button and a Daily activity report button.",
  },
  {
    image: deltaguardDailyActivityReportImage,
    caption: "Electronic Daily Activity Reports (DARs)",
    altText:
      "DeltaGuard daily activity report screen with buttons to add a patrol, observation, visitor, handover or other entry.",
  },
  {
    image: deltaguardMessagesImage,
    caption: "Emergency communications",
    altText:
      "DeltaGuard messages screen: an officer confirms she is on post and reports a patrol finding to the DeltaGuard admin.",
  },
];

/** Strips the full stop from list items shown as short tags. */
function asTag(item: string) {
  return item.replace(/\.$/, "");
}

/** Long call-to-action labels wrap on small screens instead of overflowing. */
const wrappingButtonClasses =
  "h-auto min-h-12 py-3 text-center whitespace-normal";

/**
 * /technologies/deltaguard-app: Deltacon's mobile security management and
 * guard tour application, shown with real screens from the app.
 */
export default function DeltaguardAppPage() {
  const {
    hero,
    introduction,
    transformation,
    features,
    commandCenter,
    clientAccess,
    homelandSecurity,
    safetyAct,
    clientValue,
    difference,
    industries,
    faq,
    finalCallToAction,
  } = deltaguardApp;

  return (
    <>
      {/* 1. Hero */}
      <header className="relative overflow-hidden bg-navy-975 text-white">
        <div aria-hidden="true" className="absolute inset-0 security-pattern" />
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-gold-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-navy-600/30 blur-3xl"
        />

        <div className="relative page-container grid grid-cols-1 items-center gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div className="hero-entrance flex flex-col gap-6">
            <Breadcrumbs items={[{ label: deltaguardAppName }]} />
            <p className="flex items-center gap-3 font-heading text-sm font-semibold tracking-[0.3em] text-gold-400 uppercase">
              <span aria-hidden="true" className="relative flex size-2.5">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
              </span>
              Technologies · {deltaguardAppName}
            </p>
            <div className="flex flex-col gap-4">
              <h1 className="max-w-3xl text-4xl font-bold uppercase sm:text-5xl lg:text-6xl">
                {hero.title}
              </h1>
              <p className="font-heading text-xl font-semibold tracking-wide text-gold-300 sm:text-2xl">
                {hero.tagline}
              </p>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed font-semibold text-navy-100">
              {hero.lead}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                variant="accent"
                size="xl"
                className={wrappingButtonClasses}
              >
                <Link href={requestServiceLink.href}>
                  {hero.primaryCallToAction}
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outlineOnDark"
                size="xl"
                className={wrappingButtonClasses}
              >
                <Link href={requestServiceLink.href}>
                  {hero.secondaryCallToAction}
                </Link>
              </Button>
            </div>
          </div>

          {/* The officer app, with radar rings and floating highlights. */}
          <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-[150%] -translate-x-1/2 -translate-y-1/2"
            >
              <span className="radar-ring absolute inset-0 rounded-full border border-gold-400/50" />
              <span className="radar-ring absolute inset-0 rounded-full border border-gold-400/50" />
              <span className="radar-ring absolute inset-0 rounded-full border border-gold-400/50" />
            </div>
            <div data-reveal="zoom" className="float-gentle relative">
              <PhoneFrame>
                <Image
                  src={deltaguardOfficerHomeImage}
                  alt="DeltaGuard officer app home screen: status On Duty at Houston, a handover note from the previous shift and today's 06:00–18:00 shift."
                  fill
                  priority
                  sizes="(min-width: 640px) 21rem, 19rem"
                  placeholder="blur"
                  className="object-cover object-top"
                />
              </PhoneFrame>
            </div>
            <div
              aria-hidden="true"
              className="float-gentle-delayed absolute top-[42%] -left-6 flex items-center gap-2 rounded-xl border border-white/10 bg-navy-900/90 px-3 py-2 text-sm font-semibold shadow-xl backdrop-blur sm:-left-28"
            >
              <span className="flex size-7 items-center justify-center rounded-lg bg-red-500 text-white">
                <Siren className="size-4" />
              </span>
              SOS Emergency Alert
            </div>
            <div
              aria-hidden="true"
              className="float-gentle absolute -right-4 bottom-24 flex items-center gap-2 rounded-xl border border-white/10 bg-navy-900/90 px-3 py-2 text-sm font-semibold shadow-xl backdrop-blur sm:-right-20"
            >
              <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500 text-navy-975">
                <Navigation className="size-4" />
              </span>
              GPS-Enabled Clock-In
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="scanner-line relative h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600"
        />
      </header>

      {/* 2. Introduction */}
      <section aria-label="About the platform" className="section-spacing">
        <div className="page-container grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div data-reveal="left" className="flex flex-col gap-5">
            {introduction.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "text-xl leading-relaxed text-navy-900"
                    : "text-lg leading-relaxed text-muted-foreground"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
          <ul data-reveal-stagger className="flex flex-col gap-4">
            {introduction.pillars.map((pillar, index) => {
              const Icon = introductionPillarIcons[index] ?? ShieldCheck;
              return (
                <li
                  key={pillar}
                  className="group flex items-center gap-5 rounded-2xl bg-navy-900 security-pattern p-5 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950 transition-transform duration-300 group-hover:scale-110">
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <span className="font-heading text-xl font-bold tracking-wide uppercase">
                    {pillar}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. Technology that transforms physical security */}
      <section
        aria-labelledby="transformation-heading"
        className="bg-paper section-spacing"
      >
        <div className="page-container flex flex-col gap-12">
          <SectionHeading
            id="transformation-heading"
            eyebrow="Why it matters"
            title={transformation.title}
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div
              data-reveal="left"
              className="flex flex-col gap-3 rounded-2xl border border-dashed border-navy-200 bg-white/60 p-6 sm:p-8"
            >
              <p className="font-heading text-sm font-semibold tracking-[0.25em] text-navy-600 uppercase">
                Traditional security
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {transformation.traditional}
              </p>
            </div>
            <div
              data-reveal="right"
              className="flex flex-col gap-3 rounded-2xl bg-navy-900 security-pattern p-6 text-white shadow-xl sm:p-8"
            >
              <p className="font-heading text-sm font-semibold tracking-[0.25em] text-gold-400 uppercase">
                The Deltacon approach
              </p>
              <p className="text-lg leading-relaxed text-navy-100">
                {transformation.deltacon}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <p data-reveal className="text-lg font-semibold text-navy-900">
              {transformation.listIntroduction}
            </p>
            <ul
              data-reveal-stagger
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {transformation.list.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
                >
                  <CircleCheck
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-gold-600"
                  />
                  <span className="text-navy-900">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p
            data-reveal
            className="border-l-4 border-gold-500 pl-5 font-heading text-2xl font-semibold tracking-wide text-navy-900"
          >
            {transformation.closing}
          </p>
        </div>
      </section>

      {/* 4. Application features, beside the app's own screens */}
      <section aria-labelledby="features-heading" className="section-spacing">
        <div className="page-container flex flex-col gap-12">
          <SectionHeading
            id="features-heading"
            eyebrow={deltaguardAppName}
            title={features.title}
          />
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[20rem_1fr] xl:grid-cols-[22rem_1fr]">
            <figure className="app-showcase mx-auto flex w-full max-w-[20rem] flex-col gap-5 lg:sticky lg:top-40 xl:max-w-[22rem]">
              <PhoneFrame>
                <div className="app-screen-cycle absolute inset-0">
                  {appScreens.map((screen) => (
                    <Image
                      key={screen.caption}
                      src={screen.image}
                      alt={screen.altText}
                      fill
                      sizes="(min-width: 1280px) 22rem, 20rem"
                      placeholder="blur"
                      className="object-cover object-top"
                    />
                  ))}
                </div>
              </PhoneFrame>
              <div aria-hidden="true" className="flex flex-col gap-3">
                <div className="app-screen-cycle grid text-center font-heading text-lg font-semibold tracking-wide text-navy-900 [&>*]:col-start-1 [&>*]:row-start-1">
                  {appScreens.map((screen) => (
                    <span key={screen.caption}>{screen.caption}</span>
                  ))}
                </div>
                <div className="flex gap-2 motion-reduce:hidden">
                  {appScreens.map((screen) => (
                    <span
                      key={screen.caption}
                      className="app-progress-track h-1 flex-1 overflow-hidden rounded-full bg-navy-100"
                    >
                      <span className="app-progress-fill block h-full bg-gold-500" />
                    </span>
                  ))}
                </div>
              </div>
              <figcaption className="sr-only">
                Screens from the {deltaguardAppName}: clock-in and clock-out,
                daily activity reports and messages.
              </figcaption>
            </figure>

            <ul
              data-reveal-stagger
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {features.items.map((feature) => {
                const Icon = featureIcons[feature.title] ?? ShieldCheck;
                return (
                  <li
                    key={feature.title}
                    className="group flex flex-col gap-3 rounded-2xl border border-border bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
                  >
                    <span className="flex size-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h3 className="text-xl font-bold text-navy-900">
                      {feature.title}
                    </h3>
                    {feature.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="leading-relaxed text-muted-foreground"
                      >
                        <UssaLinkedText text={paragraph} />
                      </p>
                    ))}
                    {feature.list && (
                      <>
                        <p className="font-semibold text-navy-900">
                          {feature.listIntroduction}
                        </p>
                        <ul className="flex flex-col gap-1.5">
                          {feature.list.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-muted-foreground"
                            >
                              <CircleCheck
                                aria-hidden="true"
                                className="mt-1 size-4 shrink-0 text-gold-600"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {feature.externalLink && (
                      <a
                        href={ussaAcademyWebsiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto self-start font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
                      >
                        {feature.externalLink.label}
                        <ExternalLink
                          aria-hidden="true"
                          className="ml-1.5 inline size-4 align-[-2px]"
                        />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. 24/7 Security Command Operations Center */}
      <section
        aria-labelledby="command-center-heading"
        className="relative overflow-hidden bg-navy-950 security-pattern section-spacing text-white"
      >
        <div className="page-container flex flex-col gap-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <SectionHeading
                id="command-center-heading"
                eyebrow="24/7 command operations"
                title={commandCenter.title}
                tone="dark"
              />
              <p
                data-reveal
                className="font-heading text-2xl font-semibold tracking-wide text-gold-300"
              >
                {commandCenter.lead}
              </p>
              <p data-reveal className="text-lg leading-relaxed text-navy-100">
                {commandCenter.introduction}
              </p>
              <p data-reveal className="leading-relaxed text-navy-200">
                {commandCenter.closing}
              </p>
            </div>
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 size-[125%] -translate-x-1/2 -translate-y-1/2"
              >
                <span className="radar-ring absolute inset-0 rounded-full border border-gold-400/40" />
                <span className="radar-ring absolute inset-0 rounded-full border border-gold-400/40" />
                <span className="radar-ring absolute inset-0 rounded-full border border-gold-400/40" />
              </div>
              <div data-reveal="right" className="relative">
                <BrowserFrame
                  image={deltaguardWelfareBoardImage}
                  altText="DeltaGuard welfare checks live board: officers on duty with their shift, last check, next check, phone heartbeat, battery and the option to pause checks."
                  address="DeltaGuard · Welfare checks · Live board"
                  sizes="(min-width: 1024px) 40rem, 100vw"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <p data-reveal className="text-lg font-semibold text-white">
              {commandCenter.listIntroduction}
            </p>
            <ul
              data-reveal-stagger
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {commandCenter.list.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors duration-300 hover:border-gold-500/50 hover:bg-white/10"
                >
                  <span
                    aria-hidden="true"
                    className="relative mt-1.5 flex size-2.5 shrink-0"
                  >
                    <span className="absolute inline-flex size-full rounded-full bg-gold-400 opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-gold-400" />
                  </span>
                  <span className="text-navy-100">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p
            data-reveal
            className="flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-500/10 p-5 text-navy-100"
          >
            <TriangleAlert
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-red-300"
            />
            {commandCenter.emergencyNotice}
          </p>
        </div>
      </section>

      {/* 6. Authorized client access */}
      <section
        aria-labelledby="client-access-heading"
        className="bg-paper section-spacing"
      >
        <div className="page-container flex flex-col gap-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <SectionHeading
                id="client-access-heading"
                eyebrow="Client access"
                title={clientAccess.title}
              />
              <h3 data-reveal className="text-2xl font-bold text-navy-900">
                {clientAccess.subtitle}
              </h3>
              {clientAccess.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  data-reveal
                  className="text-lg leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              <p data-reveal className="font-semibold text-navy-900">
                {clientAccess.listIntroduction}
              </p>
              <ul data-reveal-stagger className="flex flex-col gap-2.5">
                {clientAccess.list.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CircleCheck
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-gold-600"
                    />
                    <span className="text-navy-900">{item}</span>
                  </li>
                ))}
              </ul>
              <p data-reveal className="leading-relaxed text-muted-foreground">
                {clientAccess.closing}
              </p>
              <p
                data-reveal
                className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <Lock
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-navy-600"
                />
                {clientAccess.privacyNotice}
              </p>
            </div>
            <div data-reveal="right" className="lg:sticky lg:top-40">
              <BrowserFrame
                image={deltaguardDashboardImage}
                altText="DeltaGuard dashboard: today's shifts with each officer, site, shift time, status and clock-in time, an open shift that needs cover, and welfare checks below."
                address="DeltaGuard · Dashboard"
                sizes="(min-width: 1024px) 40rem, 100vw"
              />
            </div>
          </div>

          <figure
            data-reveal="zoom"
            className="relative overflow-hidden rounded-3xl bg-navy-900 security-pattern px-6 py-10 text-center text-white sm:px-12"
          >
            <Quote
              aria-hidden="true"
              className="mx-auto mb-4 size-10 text-gold-400"
            />
            <blockquote className="mx-auto max-w-3xl font-heading text-2xl leading-snug font-semibold tracking-wide sm:text-3xl">
              {clientAccess.statement}
            </blockquote>
          </figure>
        </div>
      </section>

      {/* 7. Homeland security and anti-terrorism preparedness */}
      <section
        aria-labelledby="homeland-security-heading"
        className="section-spacing"
      >
        <div className="page-container flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <SectionHeading
                id="homeland-security-heading"
                eyebrow="Preparedness"
                title={homelandSecurity.title}
              />
              <h3 data-reveal className="text-2xl font-bold text-navy-900">
                {homelandSecurity.subtitle}
              </h3>
            </div>
            <div className="flex flex-col gap-4 lg:pt-10">
              {homelandSecurity.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  data-reveal
                  className="text-lg leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div data-reveal className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <p className="text-lg font-semibold text-navy-900 sm:shrink-0">
                {homelandSecurity.stagesIntroduction}
              </p>
              <span
                aria-hidden="true"
                className="stage-connector hidden h-0.5 flex-1 bg-gradient-to-r from-gold-500 to-transparent sm:block"
              />
            </div>
            <ol
              data-reveal-stagger
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {homelandSecurity.stages.map((stage, index) => {
                const Icon = stageIcons[index] ?? ShieldCheck;
                return (
                  <li
                    key={stage.title}
                    className="group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Watermark step number, drawn as decoration (not
                        text) so it can stay faint. */}
                    <span
                      aria-hidden="true"
                      data-step={String(index + 1).padStart(2, "0")}
                      className="absolute -top-3 right-4 font-heading text-7xl font-bold text-navy-100 transition-colors duration-300 group-hover:text-gold-300/60 before:content-[attr(data-step)]"
                    />
                    <span className="relative flex size-12 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h3 className="relative text-xl font-bold text-navy-900">
                      {stage.title}
                    </h3>
                    <p className="relative leading-relaxed text-muted-foreground">
                      {stage.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 8. The SAFETY Act */}
      <section
        aria-labelledby="safety-act-heading"
        className="bg-paper section-spacing"
      >
        <div className="page-container">
          <div
            data-reveal="zoom"
            className="grid grid-cols-1 gap-8 rounded-3xl bg-navy-900 security-pattern p-6 text-white shadow-2xl sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-12 lg:p-14"
          >
            <div className="relative flex size-24 items-center justify-center self-start">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gold-500/20 [animation-duration:3s] motion-safe:animate-ping"
              />
              <span className="relative flex size-24 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                <ShieldCheck aria-hidden="true" className="size-12" />
              </span>
            </div>
            <div className="flex flex-col gap-5">
              <h2
                id="safety-act-heading"
                className="text-3xl font-bold uppercase sm:text-4xl"
              >
                {safetyAct.title}
              </h2>
              {safetyAct.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-lg leading-relaxed text-navy-100"
                >
                  {paragraph}
                </p>
              ))}
              <p className="text-lg leading-relaxed text-navy-100">
                {safetyAct.linkSentence}{" "}
                <a
                  href={safetyAct.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-gold-300 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-400"
                >
                  {safetyAct.link.label}
                  <ExternalLink aria-hidden="true" className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
              <p className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-navy-200">
                <Scale
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-gold-400"
                />
                {safetyAct.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Value for clients */}
      <section
        aria-labelledby="client-value-heading"
        className="section-spacing"
      >
        <div className="page-container flex flex-col gap-12">
          <SectionHeading
            id="client-value-heading"
            eyebrow="Client benefits"
            title={clientValue.title}
            description={clientValue.introduction}
          />
          <ul
            data-reveal-stagger
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {clientValue.benefits.map((benefit) => {
              const Icon = benefitIcons[benefit.title] ?? ShieldCheck;
              return (
                <li
                  key={benefit.title}
                  className="group relative flex flex-col gap-3 overflow-hidden rounded-2xl bg-paper p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span className="flex size-12 items-center justify-center rounded-xl bg-white text-gold-700 shadow-sm">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="text-xl font-bold text-navy-900">
                    {benefit.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {benefit.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 10. What sets Deltacon apart */}
      <section
        aria-labelledby="difference-heading"
        className="bg-navy-950 security-pattern section-spacing text-white"
      >
        <div className="page-container flex flex-col gap-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <SectionHeading
                id="difference-heading"
                eyebrow="The Deltacon difference"
                title={difference.title}
                tone="dark"
              />
              {difference.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal
                  className={
                    index === 0
                      ? "font-heading text-2xl font-semibold tracking-wide text-gold-300"
                      : "text-lg leading-relaxed text-navy-100"
                  }
                >
                  {paragraph}
                </p>
              ))}
              <p data-reveal className="leading-relaxed text-navy-200">
                {difference.closing}
              </p>
            </div>
            <div
              data-reveal="right"
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8"
            >
              <p className="font-semibold text-white">
                {difference.listIntroduction}
              </p>
              <ul data-reveal-stagger className="flex flex-col gap-3">
                {difference.list.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <BadgeCheck
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-gold-400"
                    />
                    <span className="text-navy-100">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p
            data-reveal
            className="border-t border-white/10 pt-10 text-center font-heading text-2xl font-bold tracking-wide uppercase sm:text-3xl"
          >
            {difference.statement}
          </p>
        </div>
      </section>

      {/* 11. Industries */}
      <section
        aria-labelledby="technology-industries-heading"
        className="section-spacing"
      >
        <div className="page-container flex flex-col gap-10">
          <SectionHeading
            id="technology-industries-heading"
            eyebrow="Industries"
            title={industries.title}
            description={industries.introduction}
            alignment="center"
          />
          <ul
            data-reveal-stagger
            className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3"
          >
            {industries.list.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-full border border-border bg-paper px-4 py-2 text-navy-900 transition-colors duration-300 hover:border-gold-500 hover:bg-gold-500/10"
              >
                <Building2
                  aria-hidden="true"
                  className="size-4 shrink-0 text-gold-600"
                />
                {asTag(item)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 12. Frequently asked questions (also FAQPage structured data) */}
      <section
        aria-labelledby="faq-heading"
        className="bg-paper section-spacing"
      >
        <StructuredDataScript data={buildFaqPageData(faq.items)} />
        <div className="page-container flex flex-col gap-8">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title={faq.title} />
          <div data-reveal-stagger className="flex max-w-4xl flex-col gap-3">
            {faq.items.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-border bg-white transition-shadow open:shadow-md hover:border-gold-500/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-heading text-lg leading-snug font-bold text-navy-900">
                    {item.question}
                  </h3>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 text-navy-700 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <div className="flex flex-col gap-3 border-t border-border px-5 py-4 leading-relaxed text-muted-foreground">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Closing call to action */}
      <section
        aria-labelledby="deltaguard-call-to-action-heading"
        className="relative overflow-hidden bg-navy-975 text-white"
      >
        <div aria-hidden="true" className="absolute inset-0 security-pattern" />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl"
        />
        <div className="relative page-container flex flex-col items-center gap-6 py-20 text-center lg:py-24">
          <h2
            id="deltaguard-call-to-action-heading"
            data-reveal
            className="text-3xl font-bold uppercase sm:text-5xl"
          >
            {finalCallToAction.title}
          </h2>
          <p
            data-reveal
            className="font-heading text-xl font-semibold tracking-wide text-gold-300 sm:text-2xl"
          >
            {finalCallToAction.subtitle}
          </p>
          {finalCallToAction.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              data-reveal
              className="max-w-3xl text-lg leading-relaxed text-navy-100"
            >
              {paragraph}
            </p>
          ))}
          <div
            data-reveal
            className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <Button
              asChild
              variant="accent"
              size="xl"
              className={wrappingButtonClasses}
            >
              <Link href={requestServiceLink.href}>
                {finalCallToAction.primaryCallToAction}
                <ArrowRight aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outlineOnDark"
              size="xl"
              className={wrappingButtonClasses}
            >
              <Link href={requestServiceLink.href}>
                {finalCallToAction.secondaryCallToAction}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
