// ─── CAMERAS (Step 1) ────────────────────────────────────────────────────────
//
// image        → main product image shown in the card (PNG recommended)
// variant.image → optional per-variant image; if present, replaces the main
//                 image when that variant is active. Falls back to swatch
//                 circle in the chip if absent.
//
// For now some images point to placeholders. Replace with real PNGs:
//   product.image   → /images/<id>.png
//   variant.image   → /images/<id>_<variant>.png
//
export const cameras = [
  {
    id: 'wyze-cam-v4',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    learnMoreUrl: '#',
    badge: 'Save 22%',
    comparePrice: 35.98,
    price: 27.98,
    image: '/images/Wyze_Cam_v4.png',
    variants: [
      { id: 'white', label: 'White', swatch: '#FFFFFF', image: '/images/small_img/Wyze_Cam_v4_white.png' },
      { id: 'grey',  label: 'Grey',  swatch: '#9CA3AF', image: '/images/small_img/Wyze_Cam_v4_grey.png' },
      { id: 'black', label: 'Black', swatch: '#1F2937', image: '/images/small_img/Wyze_Cam_v4_black.png' },
    ],
  },
  {
    id: 'wyze-cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    learnMoreUrl: '#',
    badge: 'Save 12%',
    comparePrice: 39.98,
    price: 34.98,
    image: '/images/Wyze_Cam_Pan_v3.png',
    variants: [
      { id: 'white', label: 'White', swatch: '#FFFFFF', image: '/images/small_img/Wyze_Cam_Pan_v3_white.png' },
      { id: 'black', label: 'Black', swatch: '#1F2937', image: '/images/small_img/Wyze_Cam_Pan_v3_black.png' },
    ],
  },
  {
    id: 'wyze-cam-floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    learnMoreUrl: '#',
    badge: 'Save 22%',
    comparePrice: 89.98,
    price: 69.98,
    image: '/images/Wyze_Cam_Floodlight_v2.png',
    variants: [
      { id: 'white', label: 'White', swatch: '#FFFFFF', image: '/images/small_img/Wyze_Cam_Floodlight_v2_white.png' },
      { id: 'black', label: 'Black', swatch: '#1F2937', image: '/images/small_img/Wyze_Cam_Floodlight_v2_black.png' },
    ],
  },
  {
    id: 'wyze-duo-cam-doorbell',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 69.98,
    image: '/images/Wyze_Duo_Cam_Doorbell.png',
    variants: [], // no variants — no chips rendered
  },
  {
    id: 'wyze-battery-cam-pro',
    name: 'Wyze Battery Cam Pro',
    description: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 89.98,
    image: '/images/Wyze_Battery_Cam_Pro.png',
    variants: [
      { id: 'white', label: 'White', swatch: '#FFFFFF', image: '/images/small_img/Wyze_Battery_Cam_Pro_white.png' },
      { id: 'black', label: 'Black', swatch: '#1F2937', image: '/images/small_img/Wyze_Battery_Cam_Pro_black.png' },
    ],
  },
]
 
// ─── PLANS (Step 2) ──────────────────────────────────────────────────────────
export const plans = [
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    description: 'Unlimited cameras, 14-day cloud storage, person/pet/package detection.',
    badge: null,
    comparePrice: 12.99,
    price: 9.99,
    billingPeriod: '/mo',
    image: '/images/planImg.png',
    variants: [],
  },
  {
    id: 'cam-plus',
    name: 'Cam Plus',
    description: 'Per-camera plan with AI detection and 14-day cloud storage.',
    badge: null,
    comparePrice: null,
    price: 1.99,
    billingPeriod: '/mo',
    image: 'https://placehold.co/68x68/e8e8f0/555?text=Cam+Plus',
    variants: [],
  },
]
 
// ─── SENSORS (Step 3) ────────────────────────────────────────────────────────
export const sensors = [
  {
    id: 'wyze-sense-motion',
    name: 'Wyze Sense Motion Sensor',
    description: 'Detects motion up to 26 ft away with a 120° field of view.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 29.99,
    image: '/images/Wyze_Sense_Motion_Sensor.png',
    variants: [],
  },
  {
    id: 'wyze-sense-hub',
    name: 'Wyze Sense Hub (Required)',
    description: 'The brain of your Wyze security system. Required for sensors.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: 29.92,
    price: 0,
    priceLabel: 'FREE',
    image: '/images/Wyze_Sense_Hub.png',
    variants: [],
  },
  {
    id: 'wyze-sense-entry',
    name: 'Wyze Sense Entry Sensor',
    description: 'Monitors doors and windows. Know the moment something opens.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 19.99,
    image: 'https://placehold.co/68x68/e8e8f0/555?text=Entry',
    variants: [],
  },
]
 
// ─── ACCESSORIES (Step 4) ────────────────────────────────────────────────────
export const accessories = [
  {
    id: 'wyze-microsd-256',
    name: 'Wyze MicroSD Card (256GB)',
    description: 'Store 24/7 recordings locally on your Wyze Cam.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 20.98,
    image: '/images/Wyze_MicroSD_Card.png',
    variants: [],
  },
  {
    id: 'wyze-microsd-128',
    name: 'Wyze MicroSD Card (128GB)',
    description: 'Local storage for continuous recording.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 13.98,
    image: 'https://placehold.co/68x68/e8e8f0/555?text=SD+128',
    variants: [],
  },
  {
    id: 'wyze-outdoor-power',
    name: 'Wyze Outdoor Power Adapter',
    description: 'Weatherproof continuous power for your outdoor cams.',
    learnMoreUrl: '#',
    badge: null,
    comparePrice: null,
    price: 15.98,
    image: 'https://placehold.co/68x68/e8e8f0/555?text=Power',
    variants: [],
  },
]

// ─── ALL STEPS CONFIG ─────────────────────────────────────────────────────────
// Used by the accordion to render steps in order.
export const steps = [
  {
    id: 1,
    label: "Choose your cameras",
    products: cameras,
    nextLabel: "Choose your plan",
    stepKey: 'cameras',
  },
  {
    id: 2,
    label: "Choose your plan",
    products: plans,
    nextLabel: "Choose your sensors",
    stepKey: 'plans',
  },
  {
    id: 3,
    label: "Choose your sensors",
    products: sensors,
    nextLabel: "Add extra protection",
    stepKey: 'sensors',
  },
  {
    id: 4,
    label: "Add extra protection",
    products: accessories,
    nextLabel: null,
    stepKey: 'accessories',
  },
];

// ─── PRE-SEEDED SELECTION STATE ───────────────────────────────────────────────
// Mirrors the review panel in the screenshot on first load.
// Shape: { [productId]: { [variantId | '__default']: quantity } }
export const seedSelections = {
  "wyze-cam-v4": { white: 1 },
  "wyze-cam-pan-v3": { white: 2 },
  "wyze-sense-motion": { __default: 2 },
  "wyze-sense-hub": { __default: 1 },
  "wyze-microsd-256": { __default: 2 },
  "cam-unlimited": { __default: 1 },
};
