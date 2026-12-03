import { LOCATIONS_PART_1 } from "./locations-part1";
import { LOCATIONS_PART_2 } from "./locations-part2";
import type { ContentSection, LocationItem } from "./types";

export const ALL_LOCATIONS: LocationItem[] = [
  ...LOCATIONS_PART_1,
  ...LOCATIONS_PART_2,
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return ALL_LOCATIONS.find((l) => l.slug === slug);
}

export const LOCATIONS_HUB_CONTENT: {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  whenToCall: string[];
  callerChecklist: string[];
  sections: ContentSection[];
} = {
  metaTitle: "Concrete Contractors Near Schertz, TX",
  metaDescription:
    "Call (726) 268-9261 for phone-only local concrete contractor matching across Schertz, Cibolo, Universal City, Selma, Live Oak & New Braunfels, TX.",
  h1: "Concrete Contractor Service Areas Near Schertz, TX",
  heroSummary:
    "Anchored in Schertz (78154) and spanning the Guadalupe, Bexar, and Comal tri-county I-35 corridor—one fast phone call connects you directly with independent local concrete pros who know your city's exact soils, HOA rules, and municipal codes.",
  whenToCall: [
    "You live in Schertz, Cibolo, Universal City, Selma, Live Oak, or New Braunfels and need a local crew who actually knows tri-county clay and limestone geology.",
    "You want to avoid out-of-area contractors who under-build slab bases, skip HOA approval notes, or ghost you after submitting an online form.",
    "Your property sits near Cibolo Creek, the Balcones Escarpment, or mature tree-lined streets where drainage slope and root barriers are critical.",
    "You need fast scheduling for a driveway replacement, backyard patio, metal-building slab, or commercial repair along I-35 or Loop 1604.",
  ],
  callerChecklist: [
    "Your exact city and neighborhood or subdivision name (for example, Riata in Schertz or Turning Stone in Cibolo).",
    "Brief description of the concrete work needed—new pour, replacement, extension, repair, or resurfacing.",
    "Approximate dimensions or square footage (even rough paced measurements work great).",
    "Site conditions: flat lot vs. sloped terrain, mature trees nearby, or tight backyard fence gate width.",
    "Whether HOA architectural review or city right-of-way apron/sidewalk permits apply to your address.",
    "Your preferred callback window and target project start timeline.",
  ],
  sections: [
    {
      heading: "Local Concrete Dispatch Across the Tri-County Northeast San Antonio Corridor",
      image: "/images/texas-home.jpg",
      imageAlt: "Suburban Texas residential home served across Schertz and surrounding cities",
      paragraphs: [
        [
          {
            type: "text",
            text: "Concrete is never a generic commodity—especially along the northeast edge of Greater San Antonio where three counties, two distinct geological zones, and six fast-evolving municipalities collide within a 15-mile radius. Anchored in our home market of Schertz, TX (78154), Crown Concrete Contractor Schertz operates a fast, phone-only contractor matching service connecting homeowners, custom home builders, and commercial facility managers with vetted, independent local concrete professionals across Schertz and five core neighboring markets: ",
          },
          {
            type: "internal",
            text: "Cibolo, TX",
            href: "/locations/cibolo-tx",
          },
          {
            type: "text",
            text: ", ",
          },
          {
            type: "internal",
            text: "Universal City, TX",
            href: "/locations/universal-city-tx",
          },
          {
            type: "text",
            text: ", ",
          },
          {
            type: "internal",
            text: "Selma, TX",
            href: "/locations/selma-tx",
          },
          {
            type: "text",
            text: ", ",
          },
          {
            type: "internal",
            text: "Live Oak, TX",
            href: "/locations/live-oak-tx",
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
            text: " (plus adjacent pockets like Converse and Garden Ridge).",
          },
        ],
        [
          {
            type: "text",
            text: "Why does choosing a genuinely local Tri-County contractor matter so much? First, ready-mix concrete is perishable: once water hits Portland cement at the local batch plant off I-35 or FM 78, crews have a strict 60-to-90-minute placement window—even shorter on 100-degree July afternoons. Local crews know exact batch plant dispatch times, morning traffic bottlenecks along I-35 and Loop 1604, and how quickly mixes flash-set in dry Central Texas wind. Second, local professionals know each city's distinct inspection office—from the ",
          },
          {
            type: "external",
            text: "City of Schertz",
            href: "https://www.schertz.com",
          },
          {
            type: "text",
            text: " development portal to Comal and Bexar County right-of-way rules—preventing costly red-tag delays on driveway aprons, accessory building slabs, and public sidewalks.",
          },
        ],
      ],
    },
    {
      heading: "Understanding Soil & Geological Differences Across Our Service Areas",
      image: "/images/slab-pouring.jpg",
      imageAlt: "Local concrete crew pouring reinforced concrete over compacted limestone base",
      paragraphs: [
        [
          {
            type: "text",
            text: "Drive just fifteen minutes across our service map and the ground beneath your feet changes dramatically. Understanding that local geology is the difference between a driveway or patio that stays dead flat for thirty years and one that cracks wide open before its third summer. East of Interstate 35—covering much of Schertz (Savannah Square, Riata, Fairhaven, Northcliffe) and nearly all of ",
          },
          {
            type: "internal",
            text: "Cibolo, TX",
            href: "/locations/cibolo-tx",
          },
          {
            type: "text",
            text: "—properties sit over deep Blackland Prairie clay. This dense, dark clay has an extraordinarily high plasticity index: during wet Guadalupe County springs it swells powerfully upward, and during August droughts it shrinks and opens deep fissures that pull unsupported slab edges downward.",
          },
        ],
        [
          {
            type: "text",
            text: "For Blackland clay lots, independent contractors matched through our line prioritize deeper subgrade excavation, 4 to 6 inches of compacted flexible crushed limestone base, continuous tied #4 rebar mats elevated on chairs, and properly spaced control joints on every residential ",
          },
          {
            type: "internal",
            text: "concrete driveways",
            href: "/services/concrete-driveways",
          },
          {
            type: "text",
            text: " pour and backyard ",
          },
          {
            type: "internal",
            text: "concrete patios",
            href: "/services/concrete-patios",
          },
          {
            type: "text",
            text: " installation. For habitable structures and large room additions on this clay, engineers routinely specify post-tensioned ",
          },
          {
            type: "internal",
            text: "concrete foundations",
            href: "/services/concrete-foundations",
          },
          {
            type: "text",
            text: " that hold the slab under constant compressive tension.",
          },
        ],
        [
          {
            type: "text",
            text: "Head west and north across the Balcones Escarpment through ",
          },
          {
            type: "internal",
            text: "Selma, TX",
            href: "/locations/selma-tx",
          },
          {
            type: "text",
            text: " and up into western ",
          },
          {
            type: "internal",
            text: "New Braunfels, TX",
            href: "/locations/new-braunfels-tx",
          },
          {
            type: "text",
            text: " (ZIP 78132), and clay transitions rapidly into shallow caliche, fractured Edwards limestone bedrock, and rolling Hill Country slopes. Here, the primary challenge shifts from vertical clay heave to differential bearing and flash-flood runoff velocity. If half a driveway sits on solid limestone shelf while the other half rests on soft clay fill, the slab snaps straight across the transition line unless crews over-excavate and establish a uniform compacted cushion. On sloped Hill Country lots, thickened turned-down edges, integral steps, and positive surface drainage keep stormwater from scouring soil out from underneath finished concrete.",
          },
        ],
      ],
    },
    {
      heading: "Comparing Housing Eras & Project Profiles City by City",
      image: "/images/driveway-alt.jpg",
      imageAlt: "Clean residential concrete driveway and walkway in Northeast San Antonio",
      paragraphs: [
        [
          {
            type: "text",
            text: "Every city in our six-market corridor has its own architectural rhythm and signature concrete needs. In **Schertz, TX**, steady master-planned residential growth alongside thriving I-35 industrial parks generates balanced demand across every residential and commercial category—from new homeowner patio extensions and ",
          },
          {
            type: "internal",
            text: "stamped concrete",
            href: "/services/stamped-concrete",
          },
          {
            type: "text",
            text: " outdoor living spaces to heavy-duty warehouse slabs and loading docks along Schertz Parkway and Tri-County Parkway.",
          },
        ],
        [
          {
            type: "text",
            text: "Right next door in **Cibolo (78108)**, booming subdivisions such as Turning Stone, Bentwood Ranch, and Steele Creek drive massive demand for backyard living upgrades, side-yard utility walkways, third-car driveway extensions, and detached metal-building ",
          },
          {
            type: "internal",
            text: "concrete slabs",
            href: "/services/concrete-slabs",
          },
          {
            type: "text",
            text: " on semi-rural Guadalupe County lots. Moving southwest into mature Bexar County neighborhoods of ",
          },
          {
            type: "internal",
            text: "Universal City, TX",
            href: "/locations/universal-city-tx",
          },
          {
            type: "text",
            text: " (78148) and ",
          },
          {
            type: "internal",
            text: "Live Oak, TX",
            href: "/locations/live-oak-tx",
          },
          {
            type: "text",
            text: " (78233), the focus shifts sharply toward revitalizing 1970s–1990s homes: tearing out shattered original driveways, replacing oak-root-buckled ",
          },
          {
            type: "internal",
            text: "concrete sidewalks",
            href: "/services/concrete-sidewalks",
          },
          {
            type: "text",
            text: ", performing targeted ",
          },
          {
            type: "internal",
            text: "concrete repair",
            href: "/services/concrete-repair",
          },
          {
            type: "text",
            text: ", and renewing structurally intact patios with modern ",
          },
          {
            type: "internal",
            text: "concrete resurfacing",
            href: "/services/concrete-resurfacing",
          },
          {
            type: "text",
            text: " coatings.",
          },
        ],
        [
          {
            type: "text",
            text: "Meanwhile, **Selma** acts as the commercial retail engine at I-35 and Loop 1604 (anchored by The Forum and Lookout Road logistics sites), keeping ",
          },
          {
            type: "internal",
            text: "commercial concrete",
            href: "/services/commercial-concrete",
          },
          {
            type: "text",
            text: " crews busy with reinforced dumpster pads, drive-thru paving, valley gutters, and ADA ramps—while **New Braunfels** blends Creekside commercial momentum with luxury resort-style pool decks, flagstone-stamped outdoor kitchens, and long custom acreage driveways.",
          },
        ],
      ],
    },
    {
      heading: "Permits, HOA Architectural Approvals, and Right-of-Way Rules Explained",
      image: "/images/commercial-site.jpg",
      imageAlt: "Commercial concrete site preparation meeting Texas municipal code",
      paragraphs: [
        [
          {
            type: "text",
            text: "Property owners across Schertz and neighboring cities frequently ask over the phone whether their concrete project requires a city permit or HOA approval before crews break ground. While every municipality updates fee schedules periodically, three practical guidelines apply almost everywhere in the Tri-County area: First, **private backyard flatwork** like patios and garden walkways typically does not trigger city structural permits unless you are adding roof structures, electrical/plumbing tie-ins, or exceeding impervious cover limits—though nearly all newer HOAs in Schertz, Cibolo, Selma, and New Braunfels require a quick Architectural Review sketch showing setback distances from property lines and easements.",
          },
        ],
        [
          {
            type: "text",
            text: "Second, **street-facing right-of-way work**—including public sidewalks running parallel to the street, curb cuts, and the driveway apron between the sidewalk and street gutter—almost always requires municipal right-of-way permitting and pre-pour form inspection so ADA cross-slopes and stormwater gutter flow stay compliant. Third, **enclosed structural pads** for detached garages, large storage sheds, home additions, and commercial buildings require formal building permits, rebar/post-tension inspection sign-offs, and verified utility locates via Texas 811 prior to digging.",
          },
        ],
      ],
    },
    {
      heading: "How Our Phone-Only Local Matching Saves Time Across Every City",
      paragraphs: [
        [
          {
            type: "text",
            text: "Most concrete contractor directories force you through ten-screen web quizzes only to blast your phone number to out-of-town brokers who don't even service Guadalupe or Comal counties. Crown Concrete Contractor Schertz flips that script completely: we run a fast, transparent, phone-only service built specifically for Schertz and its five immediate neighboring markets. When you call (726) 268-9261, you tell us your city, approximate project scope, and timeline in plain English—and we connect you directly with an independent local concrete contractor whose crew actively works your neighborhood and specializes in your exact service.",
          },
        ],
        [
          {
            type: "text",
            text: "Not sure if your address just outside city limits (such as Converse, Marion, Garden Ridge, Bracken, or unincorporated Guadalupe County) is covered? Give us a quick 60-second ring at (726) 268-9261. Independent crews in our Tri-County network routinely travel throughout the entire Northeast San Antonio to New Braunfels corridor, and estimates are always free with zero obligation to hire.",
          },
        ],
      ],
    },
    {
      heading: "Seasonal Concrete Pouring Windows & Ready-Mix Logistics in Guadalupe, Bexar & Comal Counties",
      image: "/images/hero-concrete.jpg",
      imageAlt: "Early morning ready-mix concrete placement across Tri-County Texas job site",
      paragraphs: [
        [
          {
            type: "text",
            text: "Timing a concrete pour across Schertz, Cibolo, Universal City, Selma, Live Oak, and New Braunfels requires working with Central Texas weather rather than fighting it. Because our region experiences relatively mild winters with only brief overnight frosts, independent local crews pour year-round—making October through April prime months for residential patios, driveways, and structural slabs when moderate 60- to 80-degree afternoons promote slow, ultra-strong cement hydration with minimal surface evaporation.",
          },
        ],
        [
          {
            type: "text",
            text: "During peak summer months from June through September, experienced Tri-County finishers schedule ready-mix truck arrivals at dawn—frequently starting placement between 6:30 AM and 8:00 AM before ambient temperatures cross 95 degrees and afternoon winds accelerate plastic shrinkage cracking. Local batch plants positioned near I-35, Loop 1604, and FM 78 keep transit times short so fresh concrete arrives with optimal slump rather than stiffening inside the drum during highway traffic. Whether you are scheduling a backyard patio in Cibolo or a commercial loading apron in Selma, calling (726) 268-9261 early lets your matched contractor lock in morning batch-plant delivery slots and clean weather windows.",
          },
        ],
      ],
    },
  ],
};
