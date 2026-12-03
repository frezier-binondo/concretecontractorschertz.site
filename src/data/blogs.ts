import type { BlogPost, ContentSection } from "./types";

export const BLOG_HUB_EDITORIAL: {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  sections: ContentSection[];
} = {
  metaTitle: "Schertz Concrete Blog | Tips, Soil Guides & Repair Advice",
  metaDescription:
    "Read locally focused concrete guides for Schertz, TX homeowners and property managers: clay soil cracking, resurfacing vs. replacement, stamped patios & call prep.",
  h1: "Schertz Concrete Guides & Field Notes",
  heroSummary:
    "Practical, zero-fluff articles written specifically for Schertz, Cibolo, Universal City, Selma, Live Oak, and New Braunfels property owners—explaining why local slabs fail, when to bring in a pro, and how to compare concrete specs confidently.",
  sections: [
    {
      heading: "Why Local Concrete Knowledge Matters in South-Central Texas",
      image: "/images/slab-pouring.jpg",
      imageAlt: "Local Schertz concrete team finishing freshly placed concrete flatwork",
      paragraphs: [
        [
          {
            type: "text",
            text: "Search the internet for concrete advice and you will mostly find generic articles written for northern freeze-thaw states—guides obsessed with rock salt and four-foot frost lines that completely miss what actually destroys slabs in Guadalupe, Bexar, and Comal counties. Here along the Schertz and I-35 corridor, concrete lives in a vastly different environment: relentless summer radiant heat over 100 degrees, sudden multi-inch Gulf rainstorms that saturate subgrades in an hour, aggressive live oak root systems, and deep Blackland Prairie expansive clay that heaves and shrinks vertically season after season.",
          },
        ],
        [
          {
            type: "text",
            text: "Every guide published on the Crown Concrete Contractor Schertz blog is designed to help homeowners, builders, and commercial managers diagnose real concrete problems early, recognize when DIY patching stops working and professional structural help is necessary, and ask smart questions before committing to any quote. Industry placement standards published by the ",
          },
          {
            type: "external",
            text: "American Concrete Institute (ACI)",
            href: "https://www.concrete.org",
          },
          {
            type: "text",
            text: " consistently emphasize that educated property owners who verify base compaction, rebar placement, mix strength, and curing practices end up with concrete that outlasts cut-rate pours by twenty years or more.",
          },
        ],
      ],
    },
    {
      heading: "How to Use These Guides Before Picking Up the Phone",
      paragraphs: [
        [
          {
            type: "text",
            text: "Whether you are trying to decide if your cracked driveway needs full tear-out through local ",
          },
          {
            type: "internal",
            text: "concrete driveways",
            href: "/services/concrete-driveways",
          },
          {
            type: "text",
            text: " specialists, weighing polymer ",
          },
          {
            type: "internal",
            text: "concrete resurfacing",
            href: "/services/concrete-resurfacing",
          },
          {
            type: "text",
            text: " against ",
          },
          {
            type: "internal",
            text: "concrete repair",
            href: "/services/concrete-repair",
          },
          {
            type: "text",
            text: ", or planning a backyard expansion with ",
          },
          {
            type: "internal",
            text: "concrete patios",
            href: "/services/concrete-patios",
          },
          {
            type: "text",
            text: " and ",
          },
          {
            type: "internal",
            text: "stamped concrete",
            href: "/services/stamped-concrete",
          },
          {
            type: "text",
            text: ", our field guides break every decision into clear, scannable steps. We also tailor local recommendations for neighboring communities including ",
          },
          {
            type: "internal",
            text: "Cibolo, TX",
            href: "/locations/cibolo-tx",
          },
          {
            type: "text",
            text: " and ",
          },
          {
            type: "internal",
            text: "New Braunfels, TX",
            href: "/locations/new-braunfels-tx",
          },
          {
            type: "text",
            text: ". Whenever you are ready to skip research and speak directly with a local concrete matching specialist—zero web forms required—call (726) 268-9261.",
          },
        ],
      ],
    },
    {
      heading: "Seasonal Concrete Care Calendar for Schertz, TX Property Owners",
      image: "/images/patio-modern.jpg",
      imageAlt: "Well-maintained residential concrete patio built for Central Texas seasons",
      paragraphs: [
        [
          {
            type: "text",
            text: "Taking ten minutes twice a year to walk your exterior flatwork prevents small South Texas weather stresses from becoming costly structural failures. During **spring storm season (March through May)**, inspect roof downspouts, splash blocks, and yard swales right after heavy Guadalupe County rain—making sure water drains cleanly away from driveway aprons, patios, and foundation grade beams rather than pooling in low clay pockets. Seal any newly opened hairline expansion cracks with flexible polyurethane or polyurea sealant before rainwater washes out supporting limestone base.",
          },
        ],
        [
          {
            type: "text",
            text: "During **peak summer heat (June through September)**, rinse away abrasive dirt, fertilizer pellets, and pool chemicals from stamped or resurfaced concrete, and check whether direct afternoon sunlight has dulled your acrylic UV sealer—a quick water-drop test shows immediately if water darkens bare concrete instead of beading up. In **autumn and mild winter months (October through February)**, enjoy prime moderate pouring weather for new backyard extensions, driveways, and detached workshop slabs, and avoid spreading harsh rock-salt de-icers during occasional Texas ice events since chloride salts accelerate surface scaling on young exterior concrete.",
          },
        ],
      ],
    },
  ],
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-concrete-driveways-crack-in-schertz-tx-clay-soil",
    title: "Why Concrete Driveways Crack in Schertz, TX Expansive Clay Soil (And How Pros Prevent It)",
    metaTitle: "Why Schertz Concrete Driveways Crack in Clay Soil | Guide",
    metaDescription:
      "Learn why driveways crack in Schertz, TX Blackland clay, warning signs that require a pro, and the rebar, base & joint specs that prevent early failure.",
    category: "Driveways & Soil Engineering",
    publishedDate: "November 12, 2026",
    readTime: "6 min read",
    excerpt:
      "Discover what happens beneath Schertz driveways during spring deluges and August droughts—plus the exact base, steel rebar, and joint checklist that stops premature slab failure.",
    heroImage: "/images/driveway.jpg",
    heroImageAlt: "Reinforced concrete driveway engineered to resist Schertz TX expansive clay",
    secondaryImage: "/images/foundation-rebar.jpg",
    secondaryImageAlt: "Tied steel rebar grid elevated on chairs prior to concrete driveway pour",
    whenToCall: [
      "Driveway cracks have widened beyond 1/4 inch or show vertical height differences between sides.",
      "Water from roof downspouts disappears into a gap between your driveway and garage threshold.",
      "Large chunks are breaking off along the street gutter apron or edges where tires turn.",
      "You are replacing an old slab and want to confirm compacted limestone base and #4 rebar specs upfront.",
    ],
    callerChecklist: [
      "Approximate driveway dimensions (width x length) and number of damaged panels.",
      "Whether cracking is isolated to one area (near a tree or downspout) or spread across the entire drive.",
      "Your Schertz neighborhood or nearby city (Cibolo, Selma, Universal City, or Live Oak).",
      "Heaviest vehicles parked on the driveway (SUVs, 3/4-ton trucks, boats, or RVs).",
    ],
    sections: [
      {
        heading: "The Hidden Culprit Beneath Schertz Subdivisions: High-PI Clay",
        paragraphs: [
          [
            {
              type: "text",
              text: "If you drive down FM 3009, Savannah Square, or older sections of Woodland Oaks in Schertz, it takes less than five minutes to spot fractured residential driveways—even on houses less than ten years old. Homeowners often assume the concrete mix itself was defective, yet laboratory testing usually proves the concrete was actually undone from underneath. Schertz sits along the edge of the Texas Blackland Prairie, where expansive clay minerals absorb massive volumes of stormwater during spring rains and contract dramatically during hot, dry late summers.",
            },
          ],
          [
            {
              type: "text",
              text: "That relentless shrink-swell cycle acts like an invisible hydraulic jack lifting the middle of a slab one month and leaving hollow unsupported voids beneath the edges the next. Concrete is extraordinarily strong under compression, but comparatively weak under bending tension. When builder-grade 3.5-inch concrete bridges a clay void under the weight of a modern pickup truck, gravity wins and cracks race straight across the driveway. Engineering guidance from the ",
            },
            {
              type: "external",
              text: "Portland Cement Association (PCA)",
              href: "https://www.cement.org",
            },
            {
              type: "text",
              text: " confirms that subgrade moisture stability and uniform base support are the first line of defense against structural flatwork cracking.",
            },
          ],
        ],
      },
      {
        heading: "Four Contractor Shortcuts That Guarantee Premature Cracks",
        image: "/images/slab-pouring.jpg",
        imageAlt: "Concrete finishers properly consolidating and screeding a reinforced pour",
        paragraphs: [
          [
            {
              type: "text",
              text: "While no exterior concrete is 100% immune to microscopic shrinkage hairlines, severe structural cracking almost always traces back to four avoidable installation shortcuts. Shortcut #1 is pouring straight onto native scraped dirt instead of excavating and compacting 4 to 6 inches of crushed limestone base. Shortcut #2 is using flimsy rolled wire mesh left lying flat on the ground rather than tying #3 or #4 steel rebar on 16- to 18-inch centers elevated on chairs inside the slab.",
            },
          ],
          [
            {
              type: "text",
              text: "Shortcut #3 happens right at the ready-mix truck chute: adding gallons of extra water to make concrete easier to rake slashes compressive PSI strength and increases drying shrinkage dramatically. Shortcut #4 is spacing control joints too far apart—or cutting them too late the next morning after internal shrinkage tension has already snapped the slab randomly. Whenever you plan new ",
            },
            {
              type: "internal",
              text: "concrete driveways",
              href: "/services/concrete-driveways",
            },
            {
              type: "text",
              text: " in Schertz or neighboring ",
            },
            {
              type: "internal",
              text: "Cibolo, TX",
              href: "/locations/cibolo-tx",
            },
            {
              type: "text",
              text: ", verifying all four checkpoints protects your investment for decades.",
            },
          ],
        ],
      },
      {
        heading: "Hairline Shrinkage vs. Structural Failure: When to Call a Professional",
        paragraphs: [
          [
            {
              type: "text",
              text: "Not every crack means you need a jackhammer crew tomorrow morning. Tight hairline cracks narrower than a credit card with zero vertical lip are common in cured concrete and usually need nothing more than cleaning and flexible elastomeric joint sealing through targeted ",
            },
            {
              type: "internal",
              text: "concrete repair",
              href: "/services/concrete-repair",
            },
            {
              type: "text",
              text: " to keep rainwater from reaching the clay underneath. Similarly, if your slab is level and solid but pitted on top, ",
            },
            {
              type: "internal",
              text: "concrete resurfacing",
              href: "/services/concrete-resurfacing",
            },
            {
              type: "text",
              text: " can refresh its look cleanly.",
            },
          ],
          [
            {
              type: "text",
              text: "However, when cracks open wider than 1/4 inch, edges drop by half an inch or more, or multiple panels rock when you drive over them—as often happens on older streets in ",
            },
            {
              type: "internal",
              text: "Universal City, TX",
              href: "/locations/universal-city-tx",
            },
            {
              type: "text",
              text: " and ",
            },
            {
              type: "internal",
              text: "Live Oak, TX",
              href: "/locations/live-oak-tx",
            },
            {
              type: "text",
              text: "—surface patching cannot restore broken base support. Don't forget to redirect roof downspouts at least five feet away from driveway borders and trim aggressive oak roots before replacing adjacent ",
            },
            {
              type: "internal",
              text: "concrete sidewalks",
              href: "/services/concrete-sidewalks",
            },
            {
              type: "text",
              text: ". Call Crown Concrete Contractor Schertz at (726) 268-9261 to talk through your driveway symptoms directly with a local pro—no web forms required.",
            },
          ],
        ],
      },
    ],
    externalAuthority: {
      label: "Portland Cement Association",
      href: "https://www.cement.org",
    },
  },
  {
    slug: "concrete-resurfacing-vs-replacement-schertz-homeowners",
    title: "Concrete Resurfacing vs. Full Replacement: A Schertz Homeowner's Decision Guide",
    metaTitle: "Concrete Resurfacing vs. Replacement in Schertz, TX",
    metaDescription:
      "Not sure whether to resurface or tear out your worn Schertz patio or driveway? Use this practical 5-point test to save money and avoid premature overlay failure.",
    category: "Repair & Restoration",
    publishedDate: "October 28, 2026",
    readTime: "5 min read",
    excerpt:
      "Resurfacing saves thousands when a concrete slab is structurally sound—but fails fast if placed over shifting clay. Here is how Schertz pros tell the difference in five minutes.",
    heroImage: "/images/resurfacing-pool.jpg",
    heroImageAlt: "Resurfaced backyard concrete pool deck with cool slip-resistant finish",
    secondaryImage: "/images/repair-surface.jpg",
    secondaryImageAlt: "Inspecting and prepping concrete masonry before surface restoration",
    whenToCall: [
      "Your backyard patio, front porch, or pool deck looks pitted, rust-stained, or covered in peeling old paint.",
      "You received conflicting opinions on whether a driveway should be torn out or overlaid.",
      "Existing concrete gets unbearably hot underfoot around your swimming pool in July and August.",
      "You want an honest on-site inspection before spending money on decorative coatings.",
    ],
    callerChecklist: [
      "Whether the slab has any sunken corners, tree-root heave, or wide moving cracks.",
      "Approximate square footage of the patio, porch, pool deck, or driveway.",
      "Any old paint, carpet glue, or acrylic sealer currently covering the concrete.",
      "Your preferred finish: cool-deck knock-down texture, broom microtopping, or stamped stone overlay.",
    ],
    sections: [
      {
        heading: "The Five-Minute Structural Test Every Homeowner Should Run First",
        paragraphs: [
          [
            {
              type: "text",
              text: "Standing on a stained, pitted 20-year-old patio in Schertz or ",
            },
            {
              type: "internal",
              text: "Universal City, TX",
              href: "/locations/universal-city-tx",
            },
            {
              type: "text",
              text: ", the most expensive mistake a homeowner can make goes in either direction: paying for full jackhammer demolition on a rock-solid slab that only needed a polymer overlay, OR paying for a decorative coating on top of a shifting slab that cracks right back through six months later. Technical restoration principles from the ",
            },
            {
              type: "external",
              text: "International Concrete Repair Institute (ICRI)",
              href: "https://www.icri.org",
            },
            {
              type: "text",
              text: " make one rule crystal clear: an overlay is only as stable as the structural concrete underneath it.",
            },
          ],
          [
            {
              type: "text",
              text: "Walk your slab with five quick questions: (1) Does water drain away from the house rather than pooling near walls? (2) Are individual sections level with one another without vertical trip steps? (3) Are cracks narrow, tight, and limited to less than 15% of the area? (4) Does the concrete sound solid—not hollow—when tapped with a steel bar? (5) Are edges free of tree-root lifting? If you answered yes to all five, your slab is almost certainly a prime candidate for ",
            },
            {
              type: "internal",
              text: "concrete resurfacing",
              href: "/services/concrete-resurfacing",
            },
            {
              type: "text",
              text: ".",
            },
          ],
        ],
      },
      {
        heading: "When Resurfacing Wins Hands-Down—Especially Around Pools and Porches",
        image: "/images/pool-deck.jpg",
        imageAlt: "Bright resurfaced concrete pool surround built for Texas summers",
        paragraphs: [
          [
            {
              type: "text",
              text: "Around inground swimming pools in Schertz, ",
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
              text: ", full demolition risks cracking underground pool plumbing, coping stones, and skimmer boxes. Resurfacing bypasses that risk entirely. Crews diamond-grind off chalky paste or peeling old paint, stabilize isolated cracks using ",
            },
            {
              type: "internal",
              text: "concrete repair",
              href: "/services/concrete-repair",
            },
            {
              type: "text",
              text: " primers, and spray down a textured light-colored cool-deck overlay that cuts barefoot heat drastically while hiding years of sun wear.",
            },
          ],
          [
            {
              type: "text",
              text: "Homeowners also love stampable overlays on covered front porches and back ",
            },
            {
              type: "internal",
              text: "concrete patios",
              href: "/services/concrete-patios",
            },
            {
              type: "text",
              text: "—capturing the artisan stone look of ",
            },
            {
              type: "internal",
              text: "stamped concrete",
              href: "/services/stamped-concrete",
            },
            {
              type: "text",
              text: " in 2 to 3 days with minimal lawn disruption.",
            },
          ],
        ],
      },
      {
        heading: "When Full Tear-Out Replacement Is the Only Smart Money",
        paragraphs: [
          [
            {
              type: "text",
              text: "Be wary of any salesperson promising a thin coating can permanently hide wide moving cracks, alligator-shattered driveway panels, or slabs that have sunk two inches into soft clay. Reflective cracking guarantees that whatever moves below will eventually telegraph right through an overlay. Whenever severe structural failure, root heave, or reverse drainage toward your foundation is present, full replacement through local ",
            },
            {
              type: "internal",
              text: "concrete driveways",
              href: "/services/concrete-driveways",
            },
            {
              type: "text",
              text: " pros resets the clock completely with new compacted base and steel rebar. Call (726) 268-9261 to describe your slab condition over the phone and get matched with an independent local pro who offers honest options.",
            },
          ],
        ],
      },
    ],
    externalAuthority: {
      label: "International Concrete Repair Institute",
      href: "https://www.icri.org",
    },
  },
  {
    slug: "stamped-concrete-patio-ideas-texas-heat-maintenance",
    title: "Stamped Concrete Patios in South-Central Texas: Patterns, Heat Comfort & UV Sealing",
    metaTitle: "Stamped Concrete Patio Ideas for Texas Heat | Schertz Guide",
    metaDescription:
      "Planning a stamped concrete patio in Schertz or New Braunfels? Explore heat-smart colors, popular Texas stone patterns, slip-resistant sealers & maintenance tips.",
    category: "Decorative & Outdoor Living",
    publishedDate: "October 14, 2026",
    readTime: "6 min read",
    excerpt:
      "How to choose stamped patterns, integral limestone hues, and UV-stable anti-slip sealers so your Schertz patio looks like Hill Country stone without burning bare feet.",
    heroImage: "/images/stamped.jpg",
    heroImageAlt: "Artisan pressing decorative stone stamp mats into colored concrete patio",
    secondaryImage: "/images/patio-modern.jpg",
    secondaryImageAlt: "Modern Texas backyard concrete patio shaded beside brick home",
    whenToCall: [
      "You want to expand a small builder back porch into a custom stone-look entertaining area.",
      "You are comparing stamped concrete pricing and longevity against loose flagstone or pavers.",
      "An existing stamped patio has faded in direct Texas sun and needs professional cleaning and UV re-sealing.",
      "You want integrated footings poured simultaneously for a pergola, outdoor kitchen, or fire pit.",
    ],
    callerChecklist: [
      "Patio dimensions and whether the slab sits in full afternoon sun or under a covered roof.",
      "Pattern inspiration: Texas flagstone, ashlar slate, seamless limestone skin, or wood-plank.",
      "Color direction (warm limestone/sandstone vs. cooler gray slate tones) to complement your brick or stone.",
      "Whether slip-resistant grip additive is needed for poolside or sloped walking zones.",
    ],
    sections: [
      {
        heading: "Choosing Stamped Patterns That Match Schertz & Hill Country Architecture",
        paragraphs: [
          [
            {
              type: "text",
              text: "Homes across Schertz, ",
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
              text: " feature rich limestone facades, Austin stone accents, warm stucco, and earth-toned brick. The most timeless ",
            },
            {
              type: "internal",
              text: "stamped concrete",
              href: "/services/stamped-concrete",
            },
            {
              type: "text",
              text: " installations echo those natural regional textures rather than fighting them. Three patterns lead local backyard builds: Ashlar Cut Slate (clean rectangular blocks that pair beautifully with modern patio furniture), Random Texas Flagstone (organic curved joints ideal around fire pits and pools), and Seamless Slate Skin (subtle natural rock relief without deep grout lines that rock chair legs).",
            },
          ],
          [
            {
              type: "text",
              text: "Decorative flatwork craftsmanship practices published by the ",
            },
            {
              type: "external",
              text: "American Society of Concrete Contractors (ASCC)",
              href: "https://www.ascconline.org",
            },
            {
              type: "text",
              text: " emphasize pairing integral whole-mix pigment with a contrasting antiquing release powder—creating natural stone shadowing that never peels away like painted concrete.",
            },
          ],
        ],
      },
      {
        heading: "Designing for 102-Degree Texas Sun: Color Tone & Slip Safety",
        image: "/images/outdoor-living.jpg",
        imageAlt: "Comfortable shaded backyard concrete patio with dining space",
        paragraphs: [
          [
            {
              type: "text",
              text: "Two practical decisions separate a patio your family uses every evening from one that stays empty in July: surface heat and wet traction. Dark charcoal and deep espresso pigments absorb tremendous solar energy in uncovered west-facing Schertz backyards. Choosing warm buff, desert sandstone, travertine tan, or light dove gray keeps surface temperatures significantly cooler while showcasing rich antiquing highlights.",
            },
          ],
          [
            {
              type: "text",
              text: "Second, never skip anti-slip additive in your acrylic sealer. High-gloss ungritted sealers look dramatic on day one, yet become slick as ice during a thunderstorm or pool splash. Blending fine micronized polymer traction grit into the final UV-resistant sealer coat preserves rich satin color while keeping wet footing secure for kids and grandparents alike. Pairing your decorative terrace with matching entry ",
            },
            {
              type: "internal",
              text: "concrete sidewalks",
              href: "/services/concrete-sidewalks",
            },
            {
              type: "text",
              text: " or broom-finished ",
            },
            {
              type: "internal",
              text: "concrete patios",
              href: "/services/concrete-patios",
            },
            {
              type: "text",
              text: " extends that safe finish around the entire yard.",
            },
          ],
        ],
      },
      {
        heading: "Simple 2-to-3-Year Maintenance for Decade-Long Curb Appeal",
        paragraphs: [
          [
            {
              type: "text",
              text: "Unlike wooden decks demanding constant sanding and board replacement or pavers plagued by fire-ant hills and weeds between joints, stamped concrete maintenance takes almost zero effort. Sweep abrasive grit off periodically, rinse grill grease with mild dish soap and water, and schedule a quick clean-and-reseal every 2 to 3 years on sun-exposed slabs (or every 4 to 5 years under covered porches). Thinking about adding stamped borders to ",
            },
            {
              type: "internal",
              text: "concrete driveways",
              href: "/services/concrete-driveways",
            },
            {
              type: "text",
              text: " or pouring a backyard terrace in Schertz or ",
            },
            {
              type: "internal",
              text: "Selma, TX",
              href: "/locations/selma-tx",
            },
            {
              type: "text",
              text: "? Call (726) 268-9261 directly to speak with a local decorative concrete specialist.",
            },
          ],
        ],
      },
    ],
    externalAuthority: {
      label: "American Society of Concrete Contractors",
      href: "https://www.ascconline.org",
    },
  },
  {
    slug: "what-to-prepare-before-calling-concrete-contractor-schertz",
    title: "What to Have Ready Before Calling a Concrete Contractor in Schertz, TX",
    metaTitle: "What to Prepare Before Calling a Concrete Contractor | Schertz",
    metaDescription:
      "Get faster, more accurate concrete estimates in Schertz, TX. Use this 6-item checklist before calling (726) 268-9261—plus smart questions to ask every contractor.",
    category: "Homeowner Planning",
    publishedDate: "September 29, 2026",
    readTime: "5 min read",
    excerpt:
      "Save days of back-and-forth when scheduling a driveway, patio, or slab estimate in Schertz. Here are the exact six details contractors need on your very first phone call.",
    heroImage: "/images/hero-concrete.jpg",
    heroImageAlt: "Local Schertz concrete team preparing forms and reinforcement on site",
    secondaryImage: "/images/commercial-site.jpg",
    secondaryImageAlt: "Well-organized concrete job site with clear material delivery access",
    whenToCall: [
      "You are ready to gather an accurate written estimate from a local Schertz contractor without dealing with web spam.",
      "You want to make sure your contractor quote includes base prep, rebar, control joints, and cleanup—not hidden add-ons.",
      "You have an HOA architectural deadline, metal-building delivery date, or commercial inspection coming up.",
      "You want help determining whether your project needs a concrete pump truck for tight backyard access.",
    ],
    callerChecklist: [
      "Rough length and width measurements (even paced off in 3-foot steps).",
      "Clear description of existing site conditions (grass, slope, trees, or broken concrete needing haul-off).",
      "Intended use & load (cars, RV, steel workshop, hot tub, pergola, or pedestrian walkway).",
      "Gate width and driveway clearance for ready-mix trucks or line pumps.",
      "HOA / city jurisdiction notes (Schertz, Cibolo, Selma, Universal City, Live Oak, or New Braunfels).",
      "Preferred start window so we match an independent crew with genuine availability.",
    ],
    sections: [
      {
        heading: "Why a 2-Minute Phone Call Beats Endless Online Quote Forms",
        paragraphs: [
          [
            {
              type: "text",
              text: "When Schertz property owners need concrete work, filling out generic web forms usually results in frustrating silence—or five disconnected sales reps calling with zero knowledge of your property. Concrete estimation relies heavily on site-specific variables like ready-mix access, yard grade, clay depth, and demolition haul-off. A quick, focused phone call to Crown Concrete Contractor Schertz at (726) 268-9261 lets us match your project immediately with an independent local contractor who builds that exact work across Schertz, ",
            },
            {
              type: "internal",
              text: "Selma, TX",
              href: "/locations/selma-tx",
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
              text: ".",
            },
          ],
          [
            {
              type: "text",
              text: "Before you dial, taking three minutes to walk outside with a tape measure (or simply pacing off lengths) transforms your phone conversation from a vague ballpark into a fast, accurate on-site walkthrough.",
            },
          ],
        ],
      },
      {
        heading: "The Six Essentials Contractors Need to Scope Your Job Accurately",
        image: "/images/patio.jpg",
        imageAlt: "Finished residential backyard concrete slab measured cleanly along home perimeter",
        paragraphs: [
          [
            {
              type: "text",
              text: "**1. Approximate Dimensions:** Ready-mix concrete is priced by the cubic yard, and a 4-inch slab covers roughly 80 square feet per cubic yard. Knowing whether your patio is 12x20 or 16x32 lets pros size crew labor and truck loads accurately. **2. Demolition & Excavation:** Tell the contractor upfront if broken old concrete, tree stumps, or deep sod must be removed and hauled off before forming.",
            },
          ],
          [
            {
              type: "text",
              text: "**3. Structural Loads:** Mention if you will ever park a heavy diesel truck, RV, boat trailer, hot tub, or erect a metal building on the slab—since ",
            },
            {
              type: "internal",
              text: "concrete slabs",
              href: "/services/concrete-slabs",
            },
            {
              type: "text",
              text: " and ",
            },
            {
              type: "internal",
              text: "concrete foundations",
              href: "/services/concrete-foundations",
            },
            {
              type: "text",
              text: " require deeper beams and vapor barriers compared to basic walkways. **4. Site Access:** Measure your side fence gate width and glance up for low oak branches or power lines; narrow 36-inch gates behind fenced Schertz backyards often benefit from a concrete line pump that saves lawn damage.",
            },
          ],
          [
            {
              type: "text",
              text: "**5. Drainage & Utilities:** Note where roof downspouts dump water and whether sprinkler lines or cable conduits cross the pour zone. Always expect Texas 811 utility marking before excavation. **6. Municipal Permits & HOA Rules:** Confirm whether your project touches public right-of-way (curbs or front sidewalks) by checking resources like the ",
            },
            {
              type: "external",
              text: "City of Schertz",
              href: "https://www.schertz.com",
            },
            {
              type: "text",
              text: " development portal or your subdivision HOA covenants.",
            },
          ],
        ],
      },
      {
        heading: "Five Smart Questions to Ask During Your On-Site Walkthrough",
        paragraphs: [
          [
            {
              type: "text",
              text: "Once your matched independent local contractor walks your yard—whether for ",
            },
            {
              type: "internal",
              text: "concrete driveways",
              href: "/services/concrete-driveways",
            },
            {
              type: "text",
              text: ", ",
            },
            {
              type: "internal",
              text: "concrete patios",
              href: "/services/concrete-patios",
            },
            {
              type: "text",
              text: ", or ",
            },
            {
              type: "internal",
              text: "commercial concrete",
              href: "/services/commercial-concrete",
            },
            {
              type: "text",
              text: "—ask five quick apples-to-apples questions: What concrete PSI mix strength is specified? How many inches of compacted base and what rebar size/spacing are included? Where will expansion and control joints be placed? How will runoff drain away from the house? And does the written price include debris haul-off and final form cleanup? Ready to put this checklist to work? Call Crown Concrete Contractor Schertz directly at (726) 268-9261 today.",
            },
          ],
        ],
      },
    ],
    externalAuthority: {
      label: "City of Schertz",
      href: "https://www.schertz.com",
    },
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
