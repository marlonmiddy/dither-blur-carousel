// Every tunable lives here and is wired straight to lil-gui, so the whole look
// can be dialled in the browser instead of by editing shaders. Press `g` to
// open the panel.

export const config = {
  // Helix
  radius: 3.8,
  pitch: 1.27,
  angleStep: 0.8,
  curve: 1.0,
  cardWidth: 3.2,
  cardHeight: 1.6,
  shingle: 0.055,
  backfaceFade: 0,

  // Atmosphere
  fogNear: 8.0,
  fogFar: 20.6,
  fogStrength: 1.0,
  depthBlur: 1.0,
  lift: 0,

  // Camera
  cameraZ: 10,
  fov: 48,

  // Scroll
  wheelStrength: 0.0022,
  dragStrength: 0.007,
  ease: 0.075,
  autoSpin: 0.0,

  // Snap
  snap: true,
  snapSpeed: 0.02,
  snapDelay: 300,
  snapStiffness: 0.04,
  snapDamping: 0.54,

  // Entry
  entry: true,
  entryDuration: 1050,
  entryStagger: 60,
  entryCurve: 1.0,
  entrySoftness: 0.45,
  entryScale: 9.5,
  entryRound: 1,
  entrySpin: 9.4,
  entrySpinDuration: 2400,
  entryEaseIn: 0.29,
  entryEaseOut: 0.94,
  entryDither: 0.45,
  entryDitherLevels: 4,
  entryDitherDissolve: 1.0,
  entryDitherInk: "#000000",
  entryDitherAccent: "#ffffff",
  entryDitherPaper: "#000000",
  entryDitherGamma: 1.5,
  entryDitherMono: 0.25,

  // Hover
  hoverInEase: 0.095,
  hoverOutEase: 0.07,
  hoverCurve: 0.95,
  dimFade: 0.67,
  hoverClean: 1.0,
  hoverIntent: true,
  hoverSettleSpeed: 8,
  focusFalloff: 0.7,
  hoverBlur: 0.13,
  hoverBlurCurve: 1.0,
  hoverDither: 0.3,
  hoverDitherCurve: 1.9,
  hoverDitherLevels: 8,
  hoverDitherScale: 10,
  hoverDitherCutoff: 0.22,
  hoverDitherInk: "#000000",
  hoverDitherAccent: "#ffffff",
  hoverDitherPaper: "#000000",
  hoverDitherGamma: 1.8,
  hoverDitherMono: 0.22,

  // Click to focus
  clickToFocus: true,
  clickSlop: 6,
  focusDuration: 1300,
  focusEaseIn: 0.35,
  focusEaseOut: 0.98,

  cardBufferScale: 0.5,

  // Motion bend
  bend: 2.7,
  bendMode: "horizontal",
  bendEase: 0.12,
  bendMaxVelocity: 0.07,

  // Edge treatment
  focusSize: 0.25,
  edgePower: 1.65,
  blurStrength: 0.47,
  streakAngle: 90,
  streakSpread: 4.5,
  streakAnisotropy: 0,

  // Dissolve staging
  coupling: 0.55,
  stageStreakEnd: 0.55,
  stageDitherBegin: 0.45,
  stageHandoff: 0.75,

  // Frame-edge dither
  dither: true,
  ditherAmount: 0.77,
  ditherStart: 0.64,
  ditherPower: 1.25,
  ditherDepth: 1.0,
  ditherScale: 7.5,
  maxLevels: 8,
  minLevels: 8,
  fadeStrength: 0.4,
  ditherInk: "#000000",
  ditherAccent: "#ffffff",
  ditherPaper: "#000000",
  ditherGamma: 1.8,
  ditherMono: 0.22,
  ditherDissolve: 0,

  // Cursor trail
  trail: true,
  trailRadius: 132,
  trailSpeedInfluence: 1,
  trailSpeedRange: 6,
  trailDecay: 0.962,
  trailDissipate: 1.6,
  trailSmoothing: 0.24,
  trailIdleDelay: 220,
  trailIdleDecay: 0.869,
  trailIdleDrift: false,
  trailAmount: 0.78,
  trailCutoff: 0.125,
  trailWarp: 0.36,
  trailAberration: 0,
  trailContrast: 0.77,
  trailScale: 8.5,
  trailLevels: 6,
  trailDissolve: 1.0,
  trailInk: "#1a1a1a",
  trailAccent: "#ffffff",
  trailPaper: "#000000",
  trailGamma: 2.0,
  trailMono: 0.29,
  trailRim: 0,
  trailRimColor: "#ffffff",
  trailRimThickness: 0.3,
  trailRimSoftness: 0.45,

  background: "#000000",
};

// ─── Thekiso Mokhele — Portfolio Content ─────────────────────────────────────

export const CATEGORIES = [
  {
    slug: "hybrid-photography",
    title: "Hybrid Photography",
    description:
      "Original photographs directed and shot by Thekiso, transformed through AI lighting, texture, and world-building.",
    works: [
      {
        slug: "guluva-1",
        title: "Guluva 1",
        year: "2024",
        medium: "AI-enhanced archival print",
        description:
          "A study of township elegance and street sovereignty. Shot in Sebokeng, reimagined through generative texture and light.",
        gallery: ["guluva-1-main", "guluva-1-detail", "guluva-1-process"],
      },
      {
        slug: "ancestral-identity",
        title: "Ancestral Identity",
        year: "2024",
        medium: "Limited-edition AI-enhanced print",
        description:
          "Part of the WORLDART Gallery showing on Long Street. A meditation on lineage, memory, and the digital archive as ritual space.",
        gallery: ["ancestral-identity-main", "ancestral-identity-detail", "ancestral-identity-process"],
      },
      {
        slug: "transcendence",
        title: "Transcendence",
        year: "2024",
        medium: "Limited-edition AI-enhanced print",
        description:
          "The body as passage. Afrofuturist portraiture that treats AI not as filter but as darkroom — building worlds around the photographed self.",
        gallery: ["transcendence-main", "transcendence-detail", "transcendence-process"],
      },
    ],
  },
  {
    slug: "ai-cinema-motion",
    title: "AI Cinema & Motion",
    description:
      "Moving-image direction, experimental visual loops, and directorial AI film work including Eyeris Media Productions.",
    works: [
      {
        slug: "eyeris-showreel",
        title: "Eyeris Media Showreel",
        year: "2025",
        medium: "AI-directed moving image",
        description:
          "Selected loops and film fragments from AI Director work at Eyeris Media Productions. Tactile, intentional, culturally grounded.",
        gallery: ["eyeris-reel-1", "eyeris-reel-2", "eyeris-reel-3"],
      },
      {
        slug: "bree-street-editorial",
        title: "Bree Street Gas Explosion Editorial",
        year: "2023",
        medium: "AI fashion editorial",
        description:
          "A widely shared visual response to the Bree Street gas explosion in Johannesburg. Fashion as witness, AI as memorial.",
        gallery: ["bree-street-1", "bree-street-2", "bree-street-3"],
      },
    ],
  },
  {
    slug: "editorial-cultural-narratives",
    title: "Editorial & Cultural Narratives",
    description:
      "Concept-driven visual essays and fashion/cultural series rooted in South African spaces, memory, and Afrofuturism.",
    works: [
      {
        slug: "sebokeng-dreams",
        title: "Sebokeng Dreams",
        year: "2024",
        medium: "Visual essay",
        description:
          "Returning to the Vaal with a camera and a prompt engine. Township landscape as Afrofuturist stage set.",
        gallery: ["sebokeng-1", "sebokeng-2", "sebokeng-3"],
      },
      {
        slug: "long-street-portraits",
        title: "Long Street Portraits",
        year: "2025",
        medium: "Portrait series",
        description:
          "Cape Town's Long Street as corridor of memory. Street photography meets AI world-building in a series on place and belonging.",
        gallery: ["long-street-1", "long-street-2", "long-street-3"],
      },
    ],
  },
  {
    slug: "gallery-editions",
    title: "Gallery & Editions",
    description:
      "Fine-art and limited-edition works exhibited in physical spaces such as WORLDART Gallery in Cape Town.",
    works: [
      {
        slug: "worldart-solo-2024",
        title: "WORLDART Solo Exhibition",
        year: "2024",
        medium: "Gallery installation",
        description:
          "Limited-edition AI-enhanced prints shown at WORLDART Gallery, Long Street, Cape Town. Including Guluva 1, Ancestral Identity, and Transcendence.",
        gallery: ["worldart-install-1", "worldart-install-2", "worldart-install-3"],
      },
      {
        slug: "print-editions",
        title: "Limited Print Editions",
        year: "2024–2025",
        medium: "Archival pigment prints",
        description:
          "Numbered editions of selected hybrid works. Archival pigment on cotton rag, signed and certified.",
        gallery: ["print-editions-1", "print-editions-2", "print-editions-3"],
      },
    ],
  },
  {
    slug: "commercial-direction",
    title: "Commercial & Direction",
    description:
      "Campaign visuals, brand art direction, and commission work built for cultural and commercial partners.",
    works: [
      {
        slug: "brand-campaigns",
        title: "Brand Campaigns",
        year: "2023–2025",
        medium: "Campaign art direction",
        description:
          "Selected campaign visuals for cultural and commercial partners. AI-assisted world-building in service of brand narrative.",
        gallery: ["campaign-1", "campaign-2", "campaign-3"],
      },
      {
        slug: "commissioned-portraits",
        title: "Commissioned Portraits",
        year: "2024–2025",
        medium: "Commission work",
        description:
          "Private and institutional commissions. Personal portraiture elevated through hybrid craft.",
        gallery: ["commission-1", "commission-2", "commission-3"],
      },
    ],
  },
];

export const PROJECTS = [
  { slug: "guluva-1", title: "Guluva 1", category: "hybrid-photography" },
  { slug: "ancestral-identity", title: "Ancestral Identity", category: "hybrid-photography" },
  { slug: "transcendence", title: "Transcendence", category: "hybrid-photography" },
  { slug: "eyeris-showreel", title: "Eyeris Media Showreel", category: "ai-cinema-motion" },
  { slug: "bree-street-editorial", title: "Bree Street Editorial", category: "ai-cinema-motion" },
  { slug: "sebokeng-dreams", title: "Sebokeng Dreams", category: "editorial-cultural-narratives" },
  { slug: "long-street-portraits", title: "Long Street Portraits", category: "editorial-cultural-narratives" },
  { slug: "worldart-solo-2024", title: "WORLDART Solo Exhibition", category: "gallery-editions" },
  { slug: "print-editions", title: "Limited Print Editions", category: "gallery-editions" },
  { slug: "brand-campaigns", title: "Brand Campaigns", category: "commercial-direction" },
  { slug: "commissioned-portraits", title: "Commissioned Portraits", category: "commercial-direction" },
  { slug: "afrofuturist-landscapes", title: "Afrofuturist Landscapes", category: "hybrid-photography" },
];

export const IMAGES = [
  "/placeholders/guluva-1-cover.svg",
  "/placeholders/ancestral-identity-cover.svg",
  "/placeholders/transcendence-cover.svg",
  "/placeholders/eyeris-showreel-cover.svg",
  "/placeholders/bree-street-editorial-cover.svg",
  "/placeholders/sebokeng-dreams-cover.svg",
  "/placeholders/long-street-portraits-cover.svg",
  "/placeholders/worldart-solo-2024-cover.svg",
  "/placeholders/print-editions-cover.svg",
  "/placeholders/brand-campaigns-cover.svg",
  "/placeholders/commissioned-portraits-cover.svg",
  "/placeholders/afrofuturist-landscapes-cover.svg",
];

export function findWork(slug) {
  for (const cat of CATEGORIES) {
    const work = cat.works.find((w) => w.slug === slug);
    if (work) return { ...work, category: cat.slug, categoryTitle: cat.title };
  }
  return null;
}

export function findCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}
