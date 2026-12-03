import { SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
import { SERVICES_PART_3 } from "./services-part3";
import type { ContentSection, ServiceItem } from "./types";

export const ALL_SERVICES: ServiceItem[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
  ...SERVICES_PART_3,
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export const SERVICES_HUB_CONTENT: {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  whenToCall: string[];
  callerChecklist: string[];
  sections: ContentSection[];
} = {
  metaTitle: "Concrete Services in Schertz, TX",
  metaDescription:
    "Explore 9 specialized concrete services in Schertz, TX: driveways, patios, stamped concrete, slabs, foundations, repair, resurfacing, sidewalks & commercial.",
  h1: "Concrete Services in Schertz, TX",
  heroSummary:
    "Whether you are upgrading residential curb appeal or coordinating commercial flatwork along I-35, Crown Concrete Contractor Schertz connects you by phone with vetted local independent specialists across nine core concrete silos.",
  whenToCall: [
    "Existing flatwork shows cracks wider than 1/4 inch, vertical trip lips, or water sloping back toward your home foundation.",
    "You are planning a new driveway, patio, workshop slab, or commercial apron and need clay-soil-ready reinforcement specs.",
    "An HOA violation, city right-of-way notice, or upcoming home sale requires prompt, compliant concrete restoration.",
    "You want straight answers over the phone on repair vs. resurfacing vs. full replacement before spending a dollar.",
  ],
  callerChecklist: [
    "Which of the 9 concrete services best matches your project (or describe the problem if unsure).",
    "Approximate length and width (even paced-off estimates help contractors ballpark ready-mix volume).",
    "Whether old concrete, asphalt, trees, or turf must be demolished and cleared first.",
    "Your property's city and neighborhood (Schertz, Cibolo, Universal City, Selma, Live Oak, or New Braunfels).",
    "Any special loads: heavy pickup trucks, RV parking, hot tubs, metal buildings, or commercial semi-trucks.",
    "Your preferred timeline—urgent safety fix, upcoming HOA deadline, or seasonal upgrade.",
  ],
  sections: [
    {
      heading: "Nine Specialized Concrete Silos Built for South-Central Texas",
      image: "/images/hero-concrete.jpg",
      imageAlt: "Local concrete contractors placing steel-reinforced concrete slab in Schertz TX",
      paragraphs: [
        [
          {
            type: "text",
            text: "Not every concrete contractor excels at every type of pour. A crew that pours high-volume warehouse floors off Tri-County Parkway uses completely different equipment, mix designs, and finishing timing than a decorative artisan stamping ashlar slate patios or a restoration specialist grinding and resurfacing a 25-year-old pool deck. That is why Crown Concrete Contractor Schertz organizes our local matching network around nine clear, specialized concrete silos—so one quick phone call to (726) 268-9261 pairs your exact project with an independent local crew whose daily work matches your scope.",
          },
        ],
        [
          {
            type: "text",
            text: "Every concrete structure in Schertz and surrounding Guadalupe, Bexar, and Comal counties must stand up to two relentless local adversaries: high-plasticity expansive clay soil and brutal summer thermal swings. Technical specifications from the ",
          },
          {
            type: "external",
            text: "American Concrete Institute (ACI)",
            href: "https://www.concrete.org",
          },
          {
            type: "text",
            text: " confirm that lasting concrete relies far more on proper subgrade compaction, accurate water-to-cement ratios, continuous steel reinforcement, and timely contraction joint cutting than on surface appearance at the moment of finishing.",
          },
        ],
      ],
    },
    {
      heading: "Residential Flatwork, Decorative Upgrades, and Structural Slabs",
      image: "/images/patio-modern.jpg",
      imageAlt: "Custom residential backyard concrete patio and architectural home exterior",
      paragraphs: [
        [
          {
            type: "text",
            text: "For homeowners in Schertz, ",
          },
          {
            type: "internal",
            text: "Cibolo, TX",
            href: "/locations/cibolo-tx",
          },
          {
            type: "text",
            text: ", and ",
          },
          {
            type: "internal",
            text: "New Braunfels, TX",
            href: "/locations/new-braunfels-tx",
          },
          {
            type: "text",
            text: ", residential exterior concrete defines both daily convenience and long-term resale value. Our highest-volume residential requests begin with reinforced ",
          },
          {
            type: "internal",
            text: "concrete driveways",
            href: "/services/concrete-driveways",
          },
          {
            type: "text",
            text: " engineered with compacted limestone base and tied rebar mats to carry modern pickup trucks and boat trailers without edge shearing. In the backyard, custom ",
          },
          {
            type: "internal",
            text: "concrete patios",
            href: "/services/concrete-patios",
          },
          {
            type: "text",
            text: " and richly colored ",
          },
          {
            type: "internal",
            text: "stamped concrete",
            href: "/services/stamped-concrete",
          },
          {
            type: "text",
            text: " living areas convert bare clay yards into shaded, mud-free entertaining spaces built to support pergolas, outdoor kitchens, and hot tubs.",
          },
        ],
        [
          {
            type: "text",
            text: "Need safe access from the front drive to the back gate or facing an HOA sidewalk notice? Dedicated ",
          },
          {
            type: "internal",
            text: "concrete sidewalks",
            href: "/services/concrete-sidewalks",
          },
          {
            type: "text",
            text: " crews handle curved entry walkways, side-yard utility paths, and tree-root-damaged street panel replacements. Meanwhile, property owners erecting detached steel workshops, garages, storage sheds, or residential additions rely on our structural ",
          },
          {
            type: "internal",
            text: "concrete slabs",
            href: "/services/concrete-slabs",
          },
          {
            type: "text",
            text: " and engineered ",
          },
          {
            type: "internal",
            text: "concrete foundations",
            href: "/services/concrete-foundations",
          },
          {
            type: "text",
            text: " specialists who build to city inspection and post-tension standards.",
          },
        ],
      ],
    },
    {
      heading: "Smart Restoration vs. Commercial Sitework Along the I-35 Corridor",
      image: "/images/commercial-pump.jpg",
      imageAlt: "Commercial concrete boom pump pouring large reinforced flatwork slab",
      paragraphs: [
        [
          {
            type: "text",
            text: "Mature neighborhoods across Schertz, ",
          },
          {
            type: "internal",
            text: "Universal City, TX",
            href: "/locations/universal-city-tx",
          },
          {
            type: "text",
            text: ", and ",
          },
          {
            type: "internal",
            text: "Live Oak, TX",
            href: "/locations/live-oak-tx",
          },
          {
            type: "text",
            text: " frequently do not need expensive full demolition when flatwork starts showing its age. Honest diagnostic calls help you decide quickly between localized ",
          },
          {
            type: "internal",
            text: "concrete repair",
            href: "/services/concrete-repair",
          },
          {
            type: "text",
            text: " (crack routing, epoxy stabilization, slab leveling, and spall restoration), decorative ",
          },
          {
            type: "internal",
            text: "concrete resurfacing",
            href: "/services/concrete-resurfacing",
          },
          {
            type: "text",
            text: " (polymer overlays and cool-deck pool coatings over sound slabs), or full tear-out replacement when native clay movement has fractured a slab beyond salvage.",
          },
        ],
        [
          {
            type: "text",
            text: "On the business side, explosive logistics and retail development around Schertz Parkway and ",
          },
          {
            type: "internal",
            text: "Selma, TX",
            href: "/locations/selma-tx",
          },
          {
            type: "text",
            text: " drives nonstop demand for schedule-disciplined ",
          },
          {
            type: "internal",
            text: "commercial concrete",
            href: "/services/commercial-concrete",
          },
          {
            type: "text",
            text: ". Independent commercial crews handle heavy-duty concrete parking lots, 8-inch reinforced dumpster pads, loading dock aprons, extruded and formed curbs, valley gutters, ADA ramps, and industrial warehouse floors. Because we operate strictly by phone with zero lead forms, general contractors and homeowners alike can call (726) 268-9261 right now, explain their scope in plain English, and get connected promptly with an independent local contractor ready to walk the job.",
          },
        ],
      ],
    },
  ],
};
