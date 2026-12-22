import type { LocationFaq } from "./locations";

/*
 * /technologies/deltaguard-app: Deltacon's mobile security management and
 * guard tour application. All page text lives here, in the client's wording
 * (copy: "Advanced Security Technology & Guard Management").
 *
 * The screenshots in assets/technology come from the app itself (demo
 * data). The observation screen with "AI analysis" is not used: the copy
 * does not describe that feature.
 */

export const deltaguardAppPath = "/technologies/deltaguard-app";

/** Name in the Technologies menu, breadcrumbs and footer. */
export const deltaguardAppName = "DeltaGuard App";

export const deltaguardApp = {
  hero: {
    title: "Advanced Security Technology & Guard Management",
    tagline: "Smarter Security. Greater Accountability. Real-Time Protection.",
    lead: "Integrating professional security personnel, advanced mobile technology and 24/7 command operations to protect people, property and critical infrastructure.",
    // TODO(site owner): the request form has no "technology demonstration"
    // option yet, so both buttons open the general request form.
    primaryCallToAction: "Request a Security Technology Demonstration",
    secondaryCallToAction: "Request Security Services",
  },

  introduction: {
    paragraphs: [
      "At Deltacon Security Group, we believe effective security extends beyond the physical presence of a security officer. It requires continuous situational awareness, operational intelligence, reliable communication, documented accountability and coordinated emergency response.",
      "Our integrated mobile security management and guard tour application connects our security officers, field supervisors, management personnel, Security Command Operations Center and authorized client representatives within a unified digital platform.",
      "From routine security patrols and workforce management to emergency response and anti-terrorism preparedness, our technology-enabled approach delivers a higher level of transparency, accountability and operational oversight.",
    ],
    /** "Professional Security Personnel. Advanced Technology. Continuous Oversight." */
    pillars: [
      "Professional Security Personnel.",
      "Advanced Technology.",
      "Continuous Oversight.",
    ],
  },

  transformation: {
    title: "Technology That Transforms Physical Security",
    traditional:
      "Traditional security services often rely on manual reporting, telephone communications, paper-based timekeeping and periodic supervisory inspections.",
    deltacon:
      "Deltacon integrates digital technology into its physical security operations, providing greater visibility into security personnel, activities, incidents and service delivery.",
    listIntroduction:
      "Our mobile security management platform is designed to help:",
    list: [
      "Strengthen situational awareness.",
      "Improve security officer accountability.",
      "Verify patrol activities and contractual service delivery.",
      "Facilitate emergency communications and response.",
      "Identify and report suspicious activities.",
      "Enhance officer safety and lone-worker protection.",
      "Support anti-terrorism and threat mitigation initiatives.",
      "Provide authorized clients with direct access to security information.",
      "Maintain documented operational records.",
      "Improve workforce readiness and professional development.",
    ],
    closing:
      "Our technology serves as a force multiplier, enhancing the effectiveness of our trained security professionals.",
  },

  features: {
    title: "Advanced Mobile Security Application Features",
    items: [
      {
        title: "GPS Geolocation and Officer Tracking",
        paragraphs: [
          "Authorized operations personnel can monitor the reported geographical locations of on-duty security officers, improving workforce visibility, deployment coordination and emergency response.",
        ],
      },
      {
        title: "Geofencing and Virtual Perimeter Management",
        paragraphs: [
          "Virtual geographical boundaries can be established around designated properties, facilities and security assignments to support attendance verification, perimeter management and identification of unauthorized departures from assigned areas.",
        ],
      },
      {
        title: "GPS Breadcrumb Tracking",
        paragraphs: [
          "Historical GPS location records provide a digital representation of officer movements during assigned duties. This capability supports patrol verification, supervisory review, incident reconstruction and quality assurance.",
        ],
      },
      {
        title: "Digital Guard Tour and Patrol Verification",
        paragraphs: [
          "Security patrol activities and designated checkpoint visits can be digitally documented to support compliance with site-specific post orders and contractual requirements.",
        ],
      },
      {
        title: "SOS Emergency Panic Button",
        paragraphs: [
          "Security officers can activate an emergency SOS alert through their mobile application, communicating their distress to Deltacon's 24/7 Security Command Operations Center.",
          "This capability provides an additional layer of protection during emergencies, threatening encounters, medical incidents and other critical situations.",
        ],
      },
      {
        title: "Officer Safety Check and Lone-Worker Monitoring",
        paragraphs: [
          "Integrated safety check-in and alert functions enable officers working independently, overnight or in remote locations to confirm their status and receive operational support.",
          "Missed safety checks can be escalated in accordance with established emergency response procedures.",
        ],
      },
      {
        title: "Intelligent Workforce Scheduling",
        paragraphs: [
          "Digital scheduling enables management and authorized personnel to coordinate assignments, monitor staffing requirements, communicate schedule changes and identify potential coverage gaps.",
        ],
      },
      {
        title: "GPS-Enabled Clock-In and Clock-Out",
        paragraphs: [
          "Electronic timekeeping supports attendance verification, accurate service-hour documentation, payroll administration and contractual accountability.",
        ],
      },
      {
        title: "Digital Incident Reporting",
        paragraphs: [
          "Security officers can prepare and submit electronic incident reports directly from their assigned locations.",
        ],
        listIntroduction: "Reports may include:",
        list: [
          "Incident dates, times and locations.",
          "Detailed descriptions and observations.",
          "Actions taken by security personnel.",
          "Notifications and escalation information.",
          "Photographic and video documentation.",
          "Follow-up requirements and incident status.",
        ],
      },
      {
        title: "Electronic Daily Activity Reports (DARs)",
        paragraphs: [
          "Routine security activities, patrols, safety inspections, observations, occurrences and shift handovers can be recorded electronically.",
          "This provides clients with a more comprehensive understanding of security activities performed at their properties.",
        ],
      },
      {
        title: "Digital Employee Onboarding",
        paragraphs: [
          "Our platform supports employee onboarding, orientation, policy acknowledgment, assignment-specific instructions and administrative documentation.",
        ],
      },
      {
        title: "Continuing Education and Professional Development",
        paragraphs: [
          "Integrated training capabilities support ongoing officer education, security awareness, emergency preparedness, professional development and site-specific instruction.",
          "Our approach is reinforced by Deltacon's affiliated security training institutions, including the United States Security Academy (USSA).",
        ],
        externalLink: {
          label: "Explore Security Officer Training at www.ussa-academy.com",
        },
      },
    ] satisfies {
      title: string;
      paragraphs: string[];
      listIntroduction?: string;
      list?: string[];
      externalLink?: { label: string };
    }[],
  },

  commandCenter: {
    title: "Connected to Our 24/7 Security Command Operations Center",
    lead: "Every security officer is part of a larger operational support network.",
    introduction:
      "Deltacon's Security Command Operations Center operates 24 hours a day, seven days a week, supporting deployed security personnel, field supervisors and client security operations.",
    listIntroduction:
      "Through integration with our mobile security management platform, the Command Operations Center supports:",
    list: [
      "Security officer location monitoring.",
      "Emergency SOS and distress alert management.",
      "Security incident escalation.",
      "Lone-worker safety monitoring.",
      "Staffing and shift coverage oversight.",
      "Suspicious activity reporting.",
      "Field supervisor coordination.",
      "Emergency communications.",
      "Coordination with emergency services and law enforcement when appropriate.",
      "Operational documentation and quality assurance.",
    ],
    closing:
      "This centralized approach enables Deltacon to deliver coordinated security services across multiple locations while maintaining continuous operational oversight.",
    emergencyNotice:
      "Our mobile application supplements established emergency procedures and does not replace direct contact with 911 when immediate emergency assistance is required.",
  },

  clientAccess: {
    title: "Your Security Operations. At Your Fingertips.",
    subtitle: "Authorized Client Access and Real-Time Operational Visibility",
    paragraphs: [
      "Deltacon believes transparency is an essential component of a successful security partnership.",
      "Our mobile security management platform enables authorized client representatives to access relevant security information without having to rely exclusively on telephone calls, emails or periodic meetings.",
    ],
    listIntroduction:
      "Depending on the contracted service configuration and assigned permissions, client representatives can access:",
    list: [
      "Security officer schedules and assigned shifts.",
      "Officer location information.",
      "Security coverage and attendance information.",
      "Guard tour and patrol records.",
      "Daily Activity Reports.",
      "Incident reports.",
      "Photographic and video documentation.",
      "Security activity records.",
      "Historical operational information.",
    ],
    closing:
      "Whether you manage a single property or multiple facilities, our platform provides greater visibility into the security services being delivered.",
    privacyNotice:
      "Access to sensitive operational information is restricted according to authorized client roles, contractual requirements and applicable privacy considerations.",
    statement:
      "You should not have to wonder whether your security services are being performed. You should be able to verify them.",
  },

  homelandSecurity: {
    title: "Supporting Homeland Security and Anti-Terrorism Preparedness",
    subtitle: "Integrating People, Technology, Training and Emergency Response",
    paragraphs: [
      "Modern security threats require more than conventional guard services. Effective protective security programs must incorporate threat awareness, early identification, reliable communications, coordinated response and documented operational procedures.",
      "Deltacon's integrated security management framework is designed to support the detection, deterrence, reporting, response and mitigation functions associated with protective security and anti-terrorism preparedness.",
    ],
    stagesIntroduction: "Our technology-enabled security operations support:",
    stages: [
      {
        title: "Threat Detection and Awareness",
        text: "Security officers can document and communicate suspicious activities, security breaches, unattended items and unusual occurrences to authorized supervisory personnel.",
      },
      {
        title: "Deterrence and Protective Presence",
        text: "Digitally managed security patrols, verified guard tours and professional security personnel contribute to an organized and visible protective security program.",
      },
      {
        title: "Emergency Notification",
        text: "SOS alerts and digital incident reporting facilitate the communication of critical information to Deltacon's Security Command Operations Center.",
      },
      {
        title: "Coordinated Emergency Response",
        text: "Location awareness and centralized communications assist management personnel in coordinating security resources and notifying appropriate emergency response agencies.",
      },
      {
        title: "Incident Documentation and Mitigation",
        text: "Electronic records, photographs, videos and operational histories support incident assessment, investigations, corrective actions and post-incident reviews.",
      },
      {
        title: "Training and Operational Readiness",
        text: "Continuing education and security awareness training support the preparedness of personnel assigned to sensitive facilities and protective security operations.",
      },
    ],
  },

  safetyAct: {
    title: "The U.S. Department of Homeland Security SAFETY Act",
    paragraphs: [
      "The Support Anti-terrorism by Fostering Effective Technologies Act of 2002, commonly known as the SAFETY Act, encourages the development and deployment of effective anti-terrorism technologies, including qualifying security services, software, systems and integrated protective security programs.",
      "Deltacon's integration of professional security personnel, mobile security management technology, centralized command operations, training and documented quality assurance is designed to support capabilities relevant to the objectives of the SAFETY Act.",
      "Our approach emphasizes operational effectiveness, threat awareness, emergency communications, accountability and continuous improvement.",
    ],
    linkSentence:
      "To learn more about the federal SAFETY Act program, visit the official U.S. Department of Homeland Security website at",
    link: { label: "www.safetyact.gov", href: "https://www.safetyact.gov" },
    disclaimer:
      "Reference to the SAFETY Act describes the relevance of these capabilities to anti-terrorism preparedness and does not represent a claim that Deltacon or its mobile application has received DHS SAFETY Act Designation or Certification.",
  },

  clientValue: {
    title: "Delivering Greater Value to Our Clients",
    introduction:
      "Deltacon's technology-enabled approach provides benefits that extend beyond conventional security staffing.",
    benefits: [
      {
        title: "Greater Transparency",
        text: "Authorized clients gain direct access to security activities and operational information, improving confidence in contracted services.",
      },
      {
        title: "Enhanced Accountability",
        text: "Location records, electronic timekeeping and digital patrol documentation help verify that security personnel are performing assigned duties.",
      },
      {
        title: "Improved Emergency Responsiveness",
        text: "Integrated emergency alerts and centralized operational support help reduce unnecessary communication delays.",
      },
      {
        title: "Improved Risk Management",
        text: "Documented incidents, identified safety concerns and operational records assist clients in evaluating risks and implementing corrective measures.",
      },
      {
        title: "Better Contract Compliance",
        text: "Digital service records support verification of staffing levels, patrol requirements, coverage hours and contractual performance expectations.",
      },
      {
        title: "Reduced Administrative Burden",
        text: "Electronic reports and accessible operational information reduce dependence on paperwork and repeated requests for routine security updates.",
      },
      {
        title: "Improved Officer Safety",
        text: "SOS alerts, safety checks and lone-worker monitoring provide additional support for security personnel performing their duties.",
      },
      {
        title: "Scalable Security Management",
        text: "Our centralized platform supports security operations across individual properties, multiple facilities and geographically dispersed assignments.",
      },
      {
        title: "Greater Return on Security Investment",
        text: "Clients receive not only professional security personnel but also technology-enabled oversight, reporting, accountability and operational support.",
      },
    ],
  },

  difference: {
    title: "What Sets Deltacon Apart?",
    paragraphs: [
      "We do not simply assign a security officer to your property and leave you to manage the outcome.",
      "We integrate trained security professionals with mobile technology, centralized operational monitoring, field supervision, continuing education and client-accessible reporting.",
    ],
    listIntroduction: "Our service model brings together:",
    list: [
      "Professional armed and unarmed security officers.",
      "GPS-enabled security workforce management.",
      "Digital guard tour and patrol verification.",
      "24/7 Security Command Operations Center.",
      "Emergency SOS and lone-worker protection.",
      "Electronic reporting with multimedia documentation.",
      "Authorized client access.",
      "Continuing education and professional development.",
      "Anti-terrorism awareness and emergency preparedness.",
      "Documented quality assurance.",
    ],
    closing:
      "This integrated approach distinguishes Deltacon from security providers that rely predominantly on traditional staffing and manual operational management.",
    statement:
      "We deliver managed security solutions — not merely security guard coverage.",
  },

  industries: {
    title: "Technology-Enabled Security Across Multiple Industries",
    introduction: "Our integrated security management capabilities support:",
    list: [
      "Federal, state and local government facilities.",
      "Critical infrastructure and public utilities.",
      "Oil, gas and petrochemical facilities.",
      "Data centers and technology facilities.",
      "Healthcare and hospital facilities.",
      "Commercial real estate.",
      "Retail and shopping centers.",
      "Banks and financial institutions.",
      "Warehousing and distribution centers.",
      "Airports, seaports and transportation facilities.",
      "Gated residential and HOA communities.",
      "Educational institutions.",
      "Hotels and hospitality facilities.",
      "Construction sites.",
      "Sports venues and special events.",
      "Places of worship.",
    ],
  },

  // Copy: "What is DeltaGuard" (client FAQ), word for word.
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DeltaGuard?",
        paragraphs: [
          "DeltaGuard is Deltacon Security Group's integrated security workforce management platform, designed to support officer monitoring, patrol verification, incident reporting, workforce coordination and authorized client access.",
        ],
      },
      {
        question: "Can clients monitor their assigned security officers?",
        paragraphs: [
          "Authorized client representatives may access relevant officer location, attendance and operational information according to their contracted service configuration and assigned permissions.",
        ],
      },
      {
        question: "How does DeltaGuard verify security patrols?",
        paragraphs: [
          "DeltaGuard uses digital guard tour records, designated checkpoint documentation and GPS location information to support verification of assigned patrol activities.",
        ],
      },
      {
        question: "Does DeltaGuard provide emergency SOS alerts?",
        paragraphs: [
          "Yes. The advertised application includes an SOS function connected to Deltacon's 24/7 Security Command Operations Center. It does not replace calling 911 during an immediate emergency.",
        ],
      },
      {
        question: "Can DeltaGuard support multiple properties?",
        paragraphs: [
          "DeltaGuard is designed to support security operations across individual properties and geographically dispersed assignments through centralized operational management.",
        ],
      },
      {
        question: "Does DeltaGuard support fire watch services?",
        paragraphs: [
          "Its digital patrol documentation, incident reporting and officer monitoring capabilities can support fire watch assignments, subject to applicable fire code and site-specific requirements.",
        ],
      },
      {
        question: "Is DeltaGuard suitable for government security contracts?",
        paragraphs: [
          "Its workforce accountability, reporting and patrol documentation capabilities can support government contract requirements when appropriately configured.",
        ],
      },
      {
        question: "Is DeltaGuard certified under the DHS SAFETY Act?",
        paragraphs: [
          "Deltacon's published page does not claim DHS SAFETY Act Designation or Certification. Its integrated security approach is designed to support capabilities relevant to anti-terrorism preparedness.",
        ],
      },
      {
        question: "How can my organization request a DeltaGuard demonstration?",
        paragraphs: [
          "Prospective clients can request a demonstration through Deltacon Security Group's website to discuss the platform and their specific security requirements.",
        ],
      },
    ] satisfies LocationFaq[],
  },

  finalCallToAction: {
    title: "Experience the Deltacon Difference",
    subtitle:
      "Real-Time Visibility. Professional Protection. Measurable Accountability.",
    paragraphs: [
      "Partner with a veteran-founded security company committed to integrating professional personnel, technology, training and operational excellence.",
      "Discover how Deltacon's mobile security management system and 24/7 Security Command Operations Center can strengthen your organization's security program.",
    ],
    primaryCallToAction: "Request a Live Demonstration",
    secondaryCallToAction: "Request a Customized Security Services Quote",
  },
};
