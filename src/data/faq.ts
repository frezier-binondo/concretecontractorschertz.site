import type { InlineSegment } from "@/components/CallToAction";

export interface FaqItem {
  question: string;
  answer: InlineSegment[];
  plainAnswer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does Crown Concrete Contractor Schertz work—can I call or request a quote online?",
    plainAnswer:
      "Crown Concrete Contractor Schertz is a local contractor matching service. You can either call (726) 268-9261 directly for immediate assistance or submit a quick quote request form on our Homepage, Location pages, or Contact page. We match your scope with a vetted, independent local concrete contractor serving Schertz and nearby Tri-County cities for a free, no-obligation on-site estimate.",
    answer: [
      {
        type: "text",
        text: "Crown Concrete Contractor Schertz is a local contractor matching service. All concrete work is performed by independent, local concrete contractors—not by our referral service. You can either call (726) 268-9261 directly or submit a quick quote request on our homepage, ",
      },
      {
        type: "internal",
        text: "Cibolo, TX",
        href: "/locations/cibolo-tx",
      },
      {
        type: "text",
        text: " and nearby location pages, or our ",
      },
      {
        type: "internal",
        text: "Contact Us",
        href: "/contact",
      },
      {
        type: "text",
        text: " page to get matched with an independent local pro for a free, no-obligation on-site estimate.",
      },
    ],
  },
  {
    question: "Why do concrete driveways and patios crack so easily in Schertz, TX?",
    plainAnswer:
      "Most of Schertz and Guadalupe County sits over high-plasticity Blackland Prairie clay that swells heavily after rainstorms and shrinks during hot Texas summers. Without proper subgrade excavation, 4 to 6 inches of compacted limestone base, elevated #4 rebar reinforcement, and correctly spaced control joints, shifting clay places enormous bending stress on slabs and causes random cracking or sinking aprons.",
    answer: [
      {
        type: "text",
        text: "Schertz sits over highly expansive Central Texas clay that swells when saturated by spring storms and shrinks during 100-degree August droughts. Thin builder slabs poured directly over uncompacted dirt without elevated #4 rebar and timely control joints inevitably crack or settle. Learn how properly engineered ",
      },
      {
        type: "internal",
        text: "concrete driveways",
        href: "/services/concrete-driveways",
      },
      {
        type: "text",
        text: " and ",
      },
      {
        type: "internal",
        text: "concrete patios",
        href: "/services/concrete-patios",
      },
      {
        type: "text",
        text: " counter local clay movement.",
      },
    ],
  },
  {
    question: "How much does a concrete driveway, patio, or slab cost in Schertz, TX?",
    plainAnswer:
      "Concrete pricing in Schertz depends on square footage, slab thickness (4 inches for standard patios/drives vs. 5–6+ inches for heavy trucks or workshops), whether old broken concrete must be demolished and hauled off, compacted base depth, rebar density, backyard pump access, and finish choice (broom vs. stamped or stained). Calling (726) 268-9261 gets you a free on-site measurement and itemized quote from an independent local contractor.",
    answer: [
      {
        type: "text",
        text: "Project cost depends on five clear variables: total square footage, slab thickness (4 inches standard vs. 5–6+ inches for heavy trucks or ",
      },
      {
        type: "internal",
        text: "concrete slabs",
        href: "/services/concrete-slabs",
      },
      {
        type: "text",
        text: "), tear-out demolition and debris haul-off, compacted base and steel reinforcement specs, and decorative finish complexity (standard broom vs. ",
      },
      {
        type: "internal",
        text: "stamped concrete",
        href: "/services/stamped-concrete",
      },
      {
        type: "text",
        text: "). Calling (726) 268-9261 connects you directly for a free on-site estimate so you aren't guessing from vague online calculators.",
      },
    ],
  },
  {
    question: "How long do I have to wait before walking or driving on newly poured concrete?",
    plainAnswer:
      "In typical Schertz weather, you can usually walk carefully on freshly poured concrete after 24 to 48 hours. However, wait a full 7 days before driving standard passenger cars onto a new driveway, and wait 14 to 28 days before parking heavy 3/4-ton pickup trucks, RVs, boats, or commercial delivery vehicles. Concrete continues gaining compressive strength through day 28.",
    answer: [
      {
        type: "text",
        text: "In typical Schertz temperatures, light foot traffic is generally safe after 24 to 48 hours. Wait a full 7 days before parking standard passenger vehicles on new ",
      },
      {
        type: "internal",
        text: "concrete driveways",
        href: "/services/concrete-driveways",
      },
      {
        type: "text",
        text: ", and allow 14 to 28 days for heavy diesel pickups, RV trailers, or commercial box trucks. Technical curing benchmarks from the ",
      },
      {
        type: "external",
        text: "Portland Cement Association (PCA)",
        href: "https://www.cement.org",
      },
      {
        type: "text",
        text: " note that proper early hydration and patience prevent premature edge spalling and tire-track cracking.",
      },
    ],
  },
  {
    question: "Should I repair, resurface, or completely replace my cracked concrete?",
    plainAnswer:
      "Choose concrete repair when damage is limited to isolated cracks, minor spalled steps, or one or two settled sidewalk panels. Choose concrete resurfacing if the slab is structurally level and stable but pitted, stained, or peeling. Choose full tear-out replacement when more than 30–40% of the slab has heaved, shattered into alligator cracks, or lost soil support underneath.",
    answer: [
      {
        type: "text",
        text: "Use a three-tier rule of thumb: choose targeted ",
      },
      {
        type: "internal",
        text: "concrete repair",
        href: "/services/concrete-repair",
      },
      {
        type: "text",
        text: " for isolated cracks, spalled corners, or a couple of settled ",
      },
      {
        type: "internal",
        text: "concrete sidewalks",
        href: "/services/concrete-sidewalks",
      },
      {
        type: "text",
        text: " panels; choose polymer ",
      },
      {
        type: "internal",
        text: "concrete resurfacing",
        href: "/services/concrete-resurfacing",
      },
      {
        type: "text",
        text: " if your slab is level and structurally sound but visually ugly or hot around a pool; and invest in full replacement whenever clay heave or tree roots have shattered large sections.",
      },
    ],
  },
  {
    question: "Do I need a city permit or HOA approval for concrete work in Schertz, Cibolo, or Selma?",
    plainAnswer:
      "Private backyard patios generally do not require city permits unless adding roofs, utilities, or exceeding lot impervious cover—though most HOAs in Schertz, Cibolo, and Selma require an Architectural Review approval form first. Public street sidewalks, curb cuts, driveway aprons touching city right-of-way, and enclosed workshop/home foundation slabs typically require municipal permits and inspections.",
    answer: [
      {
        type: "text",
        text: "Private backyard patios rarely require a city permit unless paired with covered structures or plumbing, though nearly all HOAs in Schertz, ",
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
        text: "Selma, TX",
        href: "/locations/selma-tx",
      },
      {
        type: "text",
        text: " require quick architectural committee sign-off. Work touching public street right-of-way (curb aprons and street-front sidewalks) or structural pads for workshops and ",
      },
      {
        type: "internal",
        text: "concrete foundations",
        href: "/services/concrete-foundations",
      },
      {
        type: "text",
        text: " typically requires municipal permitting and pre-pour inspection.",
      },
    ],
  },
  {
    question: "What concrete thickness and steel reinforcement should I ask for on a Schertz driveway or shop slab?",
    plainAnswer:
      "For standard residential driveways and patios, ask for a minimum 4-inch slab depth with 3,500–4,000 PSI concrete and #3 or #4 steel rebar tied on 16- to 18-inch centers elevated on chairs over compacted crushed limestone base. For RV pads, heavy trucks, or detached metal-building workshops, step up to 5–6 inches thick with 12- to 18-inch monolithic turned-down perimeter beams and a 10–15 mil vapor barrier under enclosed floors.",
    answer: [
      {
        type: "text",
        text: "For standard driveways and patios, insist on a true 4-inch minimum thickness, 3,500–4,000 PSI ready-mix, compacted limestone road base, and tied #3 or #4 steel rebar lifted onto chairs. For RV parking, heavy pickups, or enclosed metal workshops, step up to 5- to 6-inch ",
      },
      {
        type: "internal",
        text: "concrete slabs",
        href: "/services/concrete-slabs",
      },
      {
        type: "text",
        text: " with monolithic turned-down perimeter beams and a polyethylene vapor retarder.",
      },
    ],
  },
  {
    question: "Does stamped concrete get too hot or slippery around Texas pools and patios?",
    plainAnswer:
      "Dark sealed concrete can get hot and slick if installed poorly, which is why experienced Texas decorative contractors recommend lighter buff, sandstone, or limestone colors that reflect summer heat—and always blend fine polymer anti-slip grit into the UV-resistant acrylic sealer. Around swimming pools, spray-textured knock-down cool-deck overlays are also popular for maximum barefoot comfort.",
    answer: [
      {
        type: "text",
        text: "Properly specified decorative concrete stays comfortable and safe even in August. Local ",
      },
      {
        type: "internal",
        text: "stamped concrete",
        href: "/services/stamped-concrete",
      },
      {
        type: "text",
        text: " pros recommend light sandstone, buff, or limestone hues in full sun and always mix fine anti-slip grit into UV-stable sealers. Around swimming pools in Schertz and ",
      },
      {
        type: "internal",
        text: "New Braunfels, TX",
        href: "/locations/new-braunfels-tx",
      },
      {
        type: "text",
        text: ", knock-down cool-deck overlays via ",
      },
      {
        type: "internal",
        text: "concrete resurfacing",
        href: "/services/concrete-resurfacing",
      },
      {
        type: "text",
        text: " are another top barefoot-friendly option.",
      },
    ],
  },
  {
    question: "Can local contractors handle commercial parking lots, dumpster pads, and ADA ramps along I-35?",
    plainAnswer:
      "Yes. Our phone-only matching network includes independent commercial concrete contractors serving Schertz, Selma, Live Oak, Universal City, Cibolo, and New Braunfels. They handle 6- to 8-inch heavy-duty truck aprons, reinforced dumpster pads, curbs and valley gutters, warehouse slabs, and ADA-compliant ramps and sidewalks—including phased pours to keep businesses open.",
    answer: [
      {
        type: "text",
        text: "Yes. Through our ",
      },
      {
        type: "internal",
        text: "commercial concrete",
        href: "/services/commercial-concrete",
      },
      {
        type: "text",
        text: " silo, property managers and GCs across Schertz, ",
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
        text: "Universal City, TX",
        href: "/locations/universal-city-tx",
      },
      {
        type: "text",
        text: " connect directly by phone with independent commercial crews for heavy-duty parking lots, dumpster pads, loading docks, curbs, and ADA-compliant sidewalks with phased scheduling.",
      },
    ],
  },
  {
    question: "What details should I have ready before calling (726) 268-9261 for a concrete estimate?",
    plainAnswer:
      "Have six quick details handy: (1) your city and neighborhood, (2) project type—new pour, replacement, extension, repair, or resurfacing, (3) rough length and width dimensions, (4) whether old concrete or tree roots must be removed, (5) any heavy loads like RVs, hot tubs, pergolas, or trucks, and (6) backyard gate width or site access notes. Even rough estimates are plenty to get you matched fast.",
    answer: [
      {
        type: "text",
        text: "To get matched with the right local contractor in under two minutes, jot down six simple details before dialing (726) 268-9261: your city/neighborhood, service type, rough length and width, whether tear-out demolition is needed, any heavy loads (RV, hot tub, pergola, or workshop), and fence/truck access clearance. See our full ",
      },
      {
        type: "internal",
        text: "Phone Directory & Preparation Guide",
        href: "/contact",
      },
      {
        type: "text",
        text: " or browse all ",
      },
      {
        type: "internal",
        text: "Service Areas",
        href: "/locations",
      },
      {
        type: "text",
        text: " before you call.",
      },
    ],
  },
];
