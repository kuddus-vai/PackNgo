import heroCrewImg from '../assets/images/hero_shifting_crew_1796041039775.jpg';
import acTechnicianImg from '../assets/images/service_ac_technician_1796041039784.jpg';
import packingCleaningImg from '../assets/images/service_packing_cleaning_1796041037437.jpg';

export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export const BRAND_INFO = {
  name: 'packNgo',
  taglineEn: 'WE HANDLE. YOU RELAX',
  taglineBn: 'ঝামেলা সামলাবো আমরা, আপনি থাকুন রিল্যাক্সে!',
  primaryPhoneDisplay: '01337-511682',
  primaryPhoneRaw: '01337511682',
  primaryWhatsapp: '8801337511682',
  secondaryPhoneDisplay: '01681-530474',
  secondaryPhoneRaw: '01681530474',
  secondaryWhatsapp: '8801681530474',
  email: 'packngoshifting@gmail.com',
  facebookUrl: 'https://www.facebook.com/packngoshifting',
  facebookHandle: 'facebook.com/packngoshifting',
  serviceHours: {
    en: 'Daily 8:00 AM – 11:00 PM (7 days a week)',
    bn: 'প্রতিদিন সকাল ৮টা – রাত ১১টা (সপ্তাহে ৭ দিন)',
  },
  logoPrimary: './assets/aistudio/WhatsApp_Image_2026-11-23_at_4.34.32_PM__1__b503f02b.jpeg',
  logoTruck: './assets/aistudio/WhatsApp_Image_2026-11-23_at_4.34.32_PM_ea062492.jpeg',
  images: {
    heroCrew: heroCrewImg,
    acTechnician: acTechnicianImg,
    packingCleaning: packingCleaningImg,
  },
} as const;

export type ServiceCategoryId = 'home' | 'office' | 'transport' | 'ac-cleaning';
export type PropertySizeId =
  | 'studio'
  | '2bhk'
  | 'large-home'
  | 'duplex'
  | 'office-small'
  | 'office-large';
export type RouteScopeId = 'dhaka' | 'interdistrict';
export type ZoneId = 'dhaka-north' | 'dhaka-south' | 'suburbs' | 'interdistrict';

export interface AreaItem {
  id: string;
  label: LocalizedText;
  zoneId: ZoneId;
}

export const SERVICE_ZONES_DATA: {
  id: ZoneId;
  label: LocalizedText;
  areas: { id: string; label: LocalizedText }[];
}[] = [
  {
    id: 'dhaka-north',
    label: { en: 'Dhaka North', bn: 'ঢাকা উত্তর' },
    areas: [
      { id: 'uttara', label: { en: 'Uttara (All Sectors)', bn: 'উত্তরা (সব সেক্টর)' } },
      { id: 'bashundhara', label: { en: 'Bashundhara R/A', bn: 'বসুন্ধরা আবাসিক' } },
      { id: 'gulshan', label: { en: 'Gulshan 1 & 2', bn: 'গুলশান ১ ও ২' } },
      { id: 'banani', label: { en: 'Banani', bn: 'বনানী' } },
      { id: 'baridhara', label: { en: 'Baridhara & DOHS', bn: 'বারিধারা ও ডিওএইচএস' } },
      { id: 'mirpur', label: { en: 'Mirpur & DOHS', bn: 'মিরপুর ও ডিওএইচএস' } },
      { id: 'mohakhali', label: { en: 'Mohakhali & Niketan', bn: 'মহাখালী ও নিকেতন' } },
      { id: 'badda', label: { en: 'Badda & Aftabnagar', bn: 'বাড্ডা ও আফতাবনগর' } },
      { id: 'nikunja', label: { en: 'Nikunja & Khilkhet', bn: 'নিকুঞ্জ ও খিলক্ষেত' } },
      { id: 'mohammadpur', label: { en: 'Mohammadpur & Lalmatia', bn: 'মোহাম্মদপুর ও লালমাটিয়া' } },
    ],
  },
  {
    id: 'dhaka-south',
    label: { en: 'Dhaka South', bn: 'ঢাকা দক্ষিণ' },
    areas: [
      { id: 'dhanmondi', label: { en: 'Dhanmondi', bn: 'ধানমন্ডি' } },
      { id: 'kalabagan', label: { en: 'Kalabagan & Panthapath', bn: 'কলাবাগান ও পান্থপথ' } },
      { id: 'green-road', label: { en: 'Green Road & Elephant Road', bn: 'গ্রীন রোড ও এলিফ্যান্ট রোড' } },
      { id: 'motijheel', label: { en: 'Motijheel & Paltan', bn: 'মতিঝিল ও পল্টন' } },
      { id: 'shantinagar', label: { en: 'Shantinagar & Malibagh', bn: 'শান্তিনগর ও মালিবাগ' } },
      { id: 'moghbazar', label: { en: 'Moghbazar & Eskaton', bn: 'মগবাজার ও ইস্কাটন' } },
      { id: 'rampura', label: { en: 'Rampura & Banasree', bn: 'রামপুরা ও বনশ্রী' } },
      { id: 'khilgaon', label: { en: 'Khilgaon & Basabo', bn: 'খিলগাঁও ও বাসাবো' } },
      { id: 'wari', label: { en: 'Wari & Old Dhaka', bn: 'ওয়ারী ও পুরান ঢাকা' } },
      { id: 'jatrabari', label: { en: 'Jatrabari & Jurain', bn: 'যাত্রাবাড়ী ও জুরাইন' } },
    ],
  },
  {
    id: 'suburbs',
    label: { en: 'New Town & Suburbs', bn: 'নতুন শহর ও পার্শ্ববর্তী' },
    areas: [
      { id: 'purbachal', label: { en: 'Purbachal 300 Feet', bn: 'পূর্বাচল ৩০০ ফিট' } },
      { id: 'jalsiri', label: { en: 'Jalsiri Abashon', bn: 'জলসিঁড়ি আবাসন' } },
      { id: 'gazipur', label: { en: 'Tongi & Gazipur', bn: 'টঙ্গী ও গাজীপুর' } },
      { id: 'savar', label: { en: 'Savar & Ashulia', bn: 'সাভার ও আশুলিয়া' } },
      { id: 'narayanganj', label: { en: 'Narayanganj', bn: 'নারায়ণগঞ্জ' } },
      { id: 'keraniganj', label: { en: 'Keraniganj', bn: 'কেরানীগঞ্জ' } },
    ],
  },
  {
    id: 'interdistrict',
    label: { en: 'Inter-District (Nationwide)', bn: 'আন্তঃজেলা (সারাদেশ)' },
    areas: [
      { id: 'chattogram', label: { en: 'Chattogram', bn: 'চট্টগ্রাম' } },
      { id: 'sylhet', label: { en: 'Sylhet', bn: 'সিলেট' } },
      { id: 'rajshahi', label: { en: 'Rajshahi', bn: 'রাজশাহী' } },
      { id: 'khulna', label: { en: 'Khulna', bn: 'খুলনা' } },
      { id: 'cumilla', label: { en: 'Cumilla', bn: 'কুমিল্লা' } },
      { id: 'mymensingh', label: { en: 'Mymensingh', bn: 'ময়মনসিংহ' } },
      { id: 'bogura', label: { en: 'Bogura', bn: 'বগুড়া' } },
      { id: 'rangpur-barishal', label: { en: 'Rangpur & Barishal', bn: 'রংপুর ও বরিশাল' } },
    ],
  },
];

export const ALL_AREAS: AreaItem[] = SERVICE_ZONES_DATA.flatMap((zone) =>
  zone.areas.map((area) => ({ ...area, zoneId: zone.id })),
);

export function getAreaLabel(areaId: string, lang: Language): string {
  const found = ALL_AREAS.find((a) => a.id === areaId);
  return found ? found.label[lang] : areaId;
}

export function isInterdistrictArea(areaId: string): boolean {
  const found = ALL_AREAS.find((a) => a.id === areaId);
  return found?.zoneId === 'interdistrict';
}

export interface EstimatorState {
  serviceCategory: ServiceCategoryId;
  propertySize: PropertySizeId;
  routeScope: RouteScopeId;
  pickupAreaId: string;
  dropAreaId: string;
  pickupFloor: number;
  dropFloor: number;
  hasPickupLift: boolean;
  hasDropLift: boolean;
  addons: {
    fullPacking: boolean;
    furnitureSetup: boolean;
    deepCleaning: boolean;
    acCount: number;
  };
}

export const DEFAULT_ESTIMATOR_STATE: EstimatorState = {
  serviceCategory: 'home',
  propertySize: '2bhk',
  routeScope: 'dhaka',
  pickupAreaId: 'uttara',
  dropAreaId: 'bashundhara',
  pickupFloor: 3,
  dropFloor: 4,
  hasPickupLift: true,
  hasDropLift: true,
  addons: {
    fullPacking: true,
    furnitureSetup: true,
    deepCleaning: false,
    acCount: 1,
  },
};

export interface ServicePillar {
  id: string;
  number: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; bn: string[] };
  image?: string;
  imageAlt?: LocalizedText;
  usesTruckBrandArt?: boolean;
  actionLabel: LocalizedText;
  presetPatch: Partial<EstimatorState>;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'home-office-shifting',
    number: { en: '01', bn: '০১' },
    title: { en: 'Home & Office Shifting', bn: 'বাসা ও অফিস শিফটিং' },
    subtitle: {
      en: 'Supervisor-led end-to-end relocation',
      bn: 'সুপারভাইজার নিয়ন্ত্রিত এন্ড-টু-এন্ড স্থানান্তর',
    },
    description: {
      en: 'From bachelor studios to large family apartments and corporate offices, a dedicated supervisor oversees careful dismantling, packing, transport, and full reassembly of your furniture and IT equipment.',
      bn: 'ব্যাচেলর রুম থেকে শুরু করে বড় ফ্যামিলি ফ্ল্যাট কিংবা কর্পোরেট অফিস—প্রফেশনাল সুপারভাইজারের তত্ত্বাবধানে খাট, আলমারি, সোফা ও আইটি ইকুইপমেন্ট খুলে নতুন ঠিকানায় নিখুঁতভাবে সেট করে দেওয়া হয়।',
    },
    highlights: {
      en: [
        'Dedicated on-site team supervisor for every move',
        'Complete dismantling and reassembly of beds, wardrobes & workstations',
        'Extra protection for fridges, TVs, washing machines & fragile glass',
        'Weekend and overnight scheduling available for offices',
      ],
      bn: [
        'প্রতিটি শিফটিংয়ে ডেডিকেটেড টিম সুপারভাইজার',
        'ফার্নিচার ও ওয়ার্কস্টেশন খোলা এবং পুনরায় ফিটিং',
        'ফ্রিজ, টিভি, ওয়াশিং মেশিন ও কাচের জিনিসে বাড়তি সুরক্ষা',
        'সপ্তাহান্তে বা ছুটির দিনে অফিস শিফটিংয়ের সুবিধা',
      ],
    },
    image: BRAND_INFO.images.heroCrew,
    imageAlt: {
      en: 'packNgo team members safely wrapping furniture and stacking boxes inside a Dhaka apartment',
      bn: 'প্যাকএনগো টিমের সদস্যরা ঢাকায় বাসার ফার্নিচার ও কার্টন নিরাপদে প্যাকিং করছেন',
    },
    actionLabel: {
      en: 'Estimate Home / Office Move',
      bn: 'বাসা/অফিস শিফটিং হিসাব করুন',
    },
    presetPatch: {
      serviceCategory: 'home',
      propertySize: '2bhk',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: false, acCount: 1 },
    },
  },
  {
    id: 'safe-transportation',
    number: { en: '02', bn: '০২' },
    title: { en: 'Safe Transportation', bn: 'সেফ ট্রান্সপোর্টেশন' },
    subtitle: {
      en: 'Covered vans & pickups across Bangladesh',
      bn: 'ঢাকা ও সারাদেশে কাভার্ড ভ্যান ও পিকআপ',
    },
    description: {
      en: 'Weather-sealed covered vans and 7 ft to 16 ft pickups built to shield your belongings from rain, sun, and dust—operated by experienced drivers and trained loading crews with upfront pricing.',
      bn: 'রোদ, বৃষ্টি ও ধুলোবালি থেকে সম্পূর্ণ সুরক্ষিত নিজস্ব কাভার্ড ভ্যান এবং ৭ ফিট থেকে ১৬ ফিট পর্যন্ত পিকআপ। অভিজ্ঞ ড্রাইভার ও প্রশিক্ষিত হেল্পার টিমের মাধ্যমে নির্ধারিত সময়ে নিরাপদ ডেলিভারি।',
    },
    highlights: {
      en: [
        'Waterproof covered vans with shock-safe loading and tie-downs',
        '7 ft pickups for narrow Dhaka lanes and 12–16 ft vans for full homes',
        'Intra-city Dhaka and inter-district routes across all 64 districts',
        'Upfront fixed quotes with zero surprise charges',
      ],
      bn: [
        'ওয়াটারপ্রুফ কাভার্ড ভ্যান ও শক-সেফ লোডিং ব্যবস্থা',
        'ঢাকার সরু গলির জন্য ৭ ফিট পিকআপ এবং বড় বাসার জন্য ১২–১৬ ফিট ভ্যান',
        'ঢাকার ভেতরে ও দেশের ৬৪ জেলায় আন্তঃজেলা ট্রান্সপোর্ট',
        'আগে থেকে নির্ধারিত স্বচ্ছ ভাড়া, কোনো লুকানো চার্জ নেই',
      ],
    },
    usesTruckBrandArt: true,
    actionLabel: {
      en: 'Estimate Vehicle Rental',
      bn: 'গাড়ির ভাড়া হিসাব করুন',
    },
    presetPatch: {
      serviceCategory: 'transport',
      propertySize: 'studio',
      addons: { fullPacking: false, furnitureSetup: false, deepCleaning: false, acCount: 0 },
    },
  },
  {
    id: 'ac-servicing',
    number: { en: '03', bn: '০৩' },
    title: { en: 'AC Servicing & Installation', bn: 'এসি সার্ভিসিং ও ইন্সটলেশন' },
    subtitle: {
      en: 'Handled safely by certified technicians',
      bn: 'এক্সপার্ট টেকনিশিয়ান দ্বারা নিরাপদ হ্যান্ডলিং',
    },
    description: {
      en: 'Improper AC removal risks gas leaks and compressor damage. Our in-house technicians perform proper gas-lock uninstallation, master jet wash, pressure checks, and neat re-installation at your new home.',
      bn: 'বাসা বদলের সময় এসি খোলার ভুলে গ্যাস লিক বা কম্প্রেসার ক্ষতির ঝুঁকি থাকে। আমাদের নিজস্ব এসি টেকনিশিয়ান গ্যাস লক করে এসি খোলা, মাস্টার ওয়াশ, গ্যাস চেক এবং নতুন বাসায় সুন্দরভাবে ফিটিং করে দেন।',
    },
    highlights: {
      en: [
        'Gas-lock uninstallation and precision re-installation',
        'Indoor & outdoor high-pressure jet and master wash',
        'Copper pipe, drain line, and gas pressure diagnostics',
        'Coordinated on moving day with the same packNgo team',
      ],
      bn: [
        'গ্যাস লক পদ্ধতিতে নিরাপদ এসি আনইন্সটলেশন ও রি-ইন্সটলেশন',
        'ইনডোর ও আউটডোর হাই-প্রেশার জেট ও মাস্টার ওয়াশ',
        'কপার পাইপ, ড্রেন লাইন ও গ্যাস প্রেশার চেকআপ',
        'শিফটিংয়ের দিনেই একই টিমের সাথে সমন্বিত এসি সাপোর্ট',
      ],
    },
    image: BRAND_INFO.images.acTechnician,
    imageAlt: {
      en: 'packNgo AC technician servicing a modern split air conditioner inside an apartment',
      bn: 'প্যাকএনগো এসি টেকনিশিয়ান আধুনিক অ্যাপার্টমেন্টে স্প্লিট এসি সার্ভিসিং করছেন',
    },
    actionLabel: {
      en: 'Add AC Service',
      bn: 'এসি সার্ভিস যোগ করুন',
    },
    presetPatch: {
      serviceCategory: 'ac-cleaning',
      addons: { fullPacking: false, furnitureSetup: false, deepCleaning: false, acCount: 2 },
    },
  },
  {
    id: 'packing-cleaning',
    number: { en: '04', bn: '০৪' },
    title: { en: 'Packing, Unpacking & Cleaning', bn: 'প্যাকিং, আনপ্যাকিং ও ক্লিনিং' },
    subtitle: {
      en: 'Multi-layer packing & move-in deep cleaning',
      bn: 'মাল্টি-লেয়ার প্যাকিং এবং মুভ-ইন ডিপ ক্লিনিং',
    },
    description: {
      en: 'We wrap every piece in bubble wrap, stretch film, corrugated rolls, and heavy-duty cartons. Before moving in or after moving out, our cleaning crew delivers a spotless, ready-to-live-in space.',
      bn: 'মানসম্মত বাবল র‍্যাপ, স্ট্রেচ ফিল্ম, করোগেটেড রোল ও হেভি-ডিউটি কার্টনে আপনার প্রতিটি আসবাব প্যাক করা হয়। নতুন বাসায় ওঠার আগে বা পুরোনো বাসা ছাড়ার পর সম্পূর্ণ ডিপ ক্লিনিং করে ঘর ঝকঝকে বুঝিয়ে দেওয়া হয়।',
    },
    highlights: {
      en: [
        'Bubble wrap, foam sheets, stretch film & sturdy cartons supplied',
        'Room-by-room labeling and organized unpacking support',
        'Move-in & move-out deep cleaning for kitchens, baths, floors & glass',
        'Clean handover with packing debris neatly cleared away',
      ],
      bn: [
        'বাবল র‍্যাপ, ফোম শিট, স্ট্রেচ র‍্যাপ ও মজবুত কার্টন সাপ্লাই',
        'রুম অনুযায়ী মার্কিং ও নিরাপদ আনপ্যাকিং সাপোর্ট',
        'কিচেন, বাথরুম, ফ্লোর ও গ্লাস মুভ-ইন/মুভ-আউট ডিপ ক্লিনিং',
        'প্যাকিং বর্জ্য ও কার্টন গুছিয়ে পরিষ্কার হ্যান্ডওভার',
      ],
    },
    image: BRAND_INFO.images.packingCleaning,
    imageAlt: {
      en: 'Sturdy moving cartons, bubble wrap, and a freshly cleaned sunlit living room ready for move-in',
      bn: 'মজবুত মুভিং কার্টন, বাবল র‍্যাপ এবং নতুন বাসার ঝকঝকে ডিপ ক্লিনিং প্রস্তুতি',
    },
    actionLabel: {
      en: 'Add Packing & Cleaning',
      bn: 'প্যাকিং ও ক্লিনিং যোগ করুন',
    },
    presetPatch: {
      serviceCategory: 'home',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: true, acCount: 1 },
    },
  },
];

export interface FleetVehicle {
  id: string;
  name: LocalizedText;
  capacity: LocalizedText;
  dimensions: LocalizedText;
  idealFor: LocalizedText;
  startingPrice: number;
  crewIncluded: LocalizedText;
  svgType: 'pickup-7ft' | 'covered-12ft' | 'covered-16ft';
  features: { en: string[]; bn: string[] };
  presetSize: PropertySizeId;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'pickup-7ft',
    name: { en: '7 ft Pickup / Mini Van', bn: '৭ ফিট পিকআপ / মিনি ভ্যান' },
    capacity: { en: '1 Ton (up to 1,000 kg)', bn: '১ টন (সর্বোচ্চ ১,০০০ কেজি)' },
    dimensions: { en: 'Length 7 ft · Width 4.5 ft', bn: 'দৈর্ঘ্য ৭ ফিট · প্রস্থ ৪.৫ ফিট' },
    idealFor: {
      en: 'Bachelor rooms, studio flats, or compact furniture moves',
      bn: 'ব্যাচেলর রুম, স্টুডিও ফ্ল্যাট বা অল্প ফার্নিচার',
    },
    startingPrice: 2500,
    crewIncluded: {
      en: 'Driver + 2 skilled helpers (optional)',
      bn: 'ড্রাইভার + ২ জন দক্ষ হেল্পার (ঐচ্ছিক)',
    },
    svgType: 'pickup-7ft',
    features: {
      en: [
        'Easily navigates narrow Dhaka lanes and tight apartment parking',
        'Fits 1 bed, 1 fridge, table/chairs & 10–15 cartons comfortably',
        'Optional waterproof tarpaulin or covered body protection',
      ],
      bn: [
        'ঢাকার সরু গলি ও ছোট পার্কিংয়ে সহজে প্রবেশযোগ্য',
        '১টি খাট, ১টি ফ্রিজ, টেবিল-চেয়ার ও ১০–১৫টি কার্টনের জন্য উপযুক্ত',
        'বৃষ্টি সুরক্ষার জন্য ত্রিপল বা কাভার্ড বডি অপশন',
      ],
    },
    presetSize: 'studio',
  },
  {
    id: 'covered-12ft',
    name: { en: '12 ft Covered Van', bn: '১২ ফিট কাভার্ড ভ্যান' },
    capacity: { en: '2 Ton (up to 2,000 kg)', bn: '২ টন (সর্বোচ্চ ২,০০০ কেজি)' },
    dimensions: {
      en: 'Length 12 ft · Width 6 ft · Height 6.5 ft',
      bn: 'দৈর্ঘ্য ১২ ফিট · প্রস্থ ৬ ফিট · উচ্চতা ৬.৫ ফিট',
    },
    idealFor: {
      en: 'Complete 2 to 3-bedroom family apartment moves',
      bn: '২ থেকে ৩ বেডরুমের পূর্ণাঙ্গ ফ্যামিলি ফ্ল্যাট',
    },
    startingPrice: 4800,
    crewIncluded: {
      en: 'Supervisor + 4 trained labor crew',
      bn: 'সুপারভাইজার + ৪ জন প্রশিক্ষিত লেবার টিম',
    },
    svgType: 'covered-12ft',
    features: {
      en: [
        'Fully sealed waterproof body for rain and dust protection',
        'Carries beds, wardrobes, sofa sets, dining & appliances in one trip',
        'Our most popular covered van for Dhaka family shifting',
      ],
      bn: [
        'সম্পূর্ণ সিল্ড ওয়াটারপ্রুফ কাভার্ড বডি (রোদ-বৃষ্টিতে ১০০% নিরাপদ)',
        'খাট, আলমারি, সোফা সেট, ডাইনিং ও সব ইলেকট্রনিক্স এক ট্রিপেই',
        'ঢাকার ভেতরে সবচেয়ে জনপ্রিয় ফ্যামিলি শিফটিং ভ্যান',
      ],
    },
    presetSize: '2bhk',
  },
  {
    id: 'covered-16ft',
    name: { en: '14–16 ft Large Covered Van', bn: '১৪–১৬ ফিট বড় কাভার্ড ভ্যান' },
    capacity: { en: '3 to 5 Ton', bn: '৩ থেকে ৫ টন' },
    dimensions: {
      en: 'Length 14–16 ft · Width 7 ft · Height 7.5 ft',
      bn: 'দৈর্ঘ্য ১৪–১৬ ফিট · প্রস্থ ৭ ফিট · উচ্চতা ৭.৫ ফিট',
    },
    idealFor: {
      en: 'Large homes, duplexes, corporate offices & inter-district moves',
      bn: 'বড় বাসা, ডুপ্লেক্স, কর্পোরেট অফিস ও আন্তঃজেলা শিফটিং',
    },
    startingPrice: 7800,
    crewIncluded: {
      en: 'Senior supervisor + 6 crew & technicians',
      bn: 'সিনিয়র সুপারভাইজার + ৬ জন লেবার ও টেকনিশিয়ান',
    },
    svgType: 'covered-16ft',
    features: {
      en: [
        'Relocates large apartments or office floors in a single trip',
        'Available from Dhaka to Chattogram, Sylhet, Rajshahi, Khulna & 64 districts',
        'Interior hooks and belt locks keep heavy furniture secure in transit',
      ],
      bn: [
        'এক ট্রিপে বড় অ্যাপার্টমেন্ট বা অফিসের সব মালামাল পরিবহন',
        'ঢাকা থেকে চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা ও ৬৪ জেলায় রুট',
        'ভেতরে হুক ও বেল্ট লক সিস্টেমে ভারী ফার্নিচার সুরক্ষিত থাকে',
      ],
    },
    presetSize: 'duplex',
  },
];

export interface ShiftingPackage {
  id: string;
  name: LocalizedText;
  audience: LocalizedText;
  startingPrice: number;
  priceSuffix?: string;
  vehicleLabel: LocalizedText;
  crewLabel: LocalizedText;
  durationLabel: LocalizedText;
  featured?: boolean;
  inclusions: { en: string[]; bn: string[] };
  preset: Partial<EstimatorState>;
}

export const SHIFTING_PACKAGES: ShiftingPackage[] = [
  {
    id: 'pkg-studio',
    name: { en: 'Bachelor / 1-Room Smart Pack', bn: 'ব্যাচেলর / ১ রুম স্মার্ট প্যাক' },
    audience: {
      en: 'Students, bachelors & compact studio flats',
      bn: 'শিক্ষার্থী, ব্যাচেলর ও ছোট স্টুডিও ফ্ল্যাট',
    },
    startingPrice: 3800,
    priceSuffix: '+',
    vehicleLabel: { en: '7 ft pickup van', bn: '৭ ফিট পিকআপ ভ্যান' },
    crewLabel: { en: '2 skilled movers', bn: '২ জন দক্ষ লেবার' },
    durationLabel: { en: '3–4 hrs', bn: '৩–৪ ঘণ্টা' },
    inclusions: {
      en: [
        '7 ft pickup van with experienced driver',
        '2 trained helpers for loading and unloading',
        'Basic bubble wrap protection for fridge & TV',
        'Dismantling and reassembly of 1 bed frame',
      ],
      bn: [
        '৭ ফিট পিকআপ ভ্যান ও অভিজ্ঞ ড্রাইভার',
        'লোডিং এবং আনলোডিংয়ের জন্য ২ জন লেবার',
        'ফ্রিজ ও টিভির জন্য বেসিক বাবল প্রটেকশন',
        '১টি খাট খোলা ও নতুন রুমে সেট করে দেওয়া',
      ],
    },
    preset: {
      serviceCategory: 'home',
      propertySize: 'studio',
      addons: { fullPacking: false, furnitureSetup: true, deepCleaning: false, acCount: 0 },
    },
  },
  {
    id: 'pkg-family',
    name: { en: 'Family 2–3 Bedroom Complete', bn: 'ফ্যামিলি ২–৩ বেডরুম কমপ্লিট' },
    audience: {
      en: 'Most popular · Stress-free family relocation',
      bn: 'সবচেয়ে জনপ্রিয় · সম্পূর্ণ টেনশনমুক্ত বাসা বদল',
    },
    startingPrice: 8900,
    priceSuffix: '+',
    vehicleLabel: { en: '12 ft covered van', bn: '১২ ফিট কাভার্ড ভ্যান' },
    crewLabel: { en: '1 supervisor + 4–5 movers', bn: '১ সুপারভাইজার + ৪–৫ লেবার' },
    durationLabel: { en: '5–7 hrs', bn: '৫–৭ ঘণ্টা' },
    featured: true,
    inclusions: {
      en: [
        '12 ft waterproof covered van',
        'Dedicated supervisor & 4–5 trained crew members',
        'Full packing with bubble wrap, stretch film & cartons',
        'Dismantling and reassembly of beds, wardrobes & dining sets',
        'Optional add-on for AC relocation and deep cleaning',
      ],
      bn: [
        '১২ ফিট ওয়াটারপ্রুফ কাভার্ড ভ্যান',
        'ডেডিকেটেড সুপারভাইজার ও ৪–৫ জনের দক্ষ লেবার টিম',
        'বাবল র‍্যাপ, স্ট্রেচ ফিল্ম ও কার্টনসহ ফুল প্যাকিং',
        'সব খাট, আলমারি ও ডাইনিং টেবিল খোলা এবং পুনরায় ফিটিং',
        'ঐচ্ছিক এসি খোলা-লাগানো ও বাসা ক্লিনিং যুক্ত করার সুবিধা',
      ],
    },
    preset: {
      serviceCategory: 'home',
      propertySize: '2bhk',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: false, acCount: 1 },
    },
  },
  {
    id: 'pkg-large-home',
    name: { en: 'Large Home Shifting Pack', bn: 'বড় বাসা শিফটিং প্যাক' },
    audience: {
      en: '3–4+ bedroom spacious family apartments',
      bn: '৩–৪+ বেডরুম বড় ফ্যামিলি অ্যাপার্টমেন্ট',
    },
    startingPrice: 18000,
    priceSuffix: '+',
    vehicleLabel: { en: '14–16 ft covered van', bn: '১৪–১৬ ফিট বড় কাভার্ড ভ্যান' },
    crewLabel: {
      en: '1 supervisor + 6 movers + carpenter',
      bn: '১ সুপারভাইজার + ৬ লেবার + কার্পেন্টার',
    },
    durationLabel: { en: '1 full day', bn: '১ পূর্ণ দিন' },
    inclusions: {
      en: [
        '14–16 ft large waterproof covered van',
        'Complete packing with bubble wrap, corrugated rolls & heavy cartons',
        'Heavy bed, cabinet, showcase & dining disassembly and fitting',
        'Room-by-room unpacking and furniture placement',
      ],
      bn: [
        '১৪–১৬ ফিট বড় ওয়াটারপ্রুফ কাভার্ড ভ্যান',
        'বাবল র‍্যাপ, করোগেটেড রোল ও হেভি কার্টনে সম্পূর্ণ প্যাকিং',
        'ভারী খাট, কেবিনেট, শোকেস ও ডাইনিং খোলা এবং ফিটিং',
        'রুম অনুযায়ী আনপ্যাকিং ও ফার্নিচার সাজিয়ে দেওয়া',
      ],
    },
    preset: {
      serviceCategory: 'home',
      propertySize: 'large-home',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: false, acCount: 2 },
    },
  },
  {
    id: 'pkg-duplex-relax',
    name: { en: 'Duplex Relax Pack', bn: 'ডুপ্লেক্স রিল্যাক্স প্যাক' },
    audience: {
      en: 'End-to-end care for duplex & luxury residences',
      bn: 'ডুপ্লেক্স ও লাক্সারি বাসার এন্ড-টু-এন্ড সলিউশন',
    },
    startingPrice: 25000,
    priceSuffix: '+',
    vehicleLabel: {
      en: '16 ft van (multi-trip ready)',
      bn: '১৬ ফিট ভ্যান (প্রয়োজনে মাল্টি-ট্রিপ)',
    },
    crewLabel: {
      en: 'Senior supervisor + 8 team members',
      bn: 'সিনিয়র সুপারভাইজার + ৮ টিম মেম্বার',
    },
    durationLabel: { en: '1–2 days (supervised)', bn: '১–২ দিন (সুপারভাইজড)' },
    inclusions: {
      en: [
        'Multi-layer premium packing with extra care for fragile glass & decor',
        'Full setup by expert carpenters and electricians',
        'Coordinated safe AC relocation by trained HVAC technicians',
        'Relaxed handover including move-in & move-out deep cleaning',
      ],
      bn: [
        'মাল্টি-লেয়ার প্রিমিয়াম প্যাকিং ও কাচের জিনিসে স্পেশাল কেয়ার',
        'এক্সপার্ট কার্পেন্টার ও ইলেকট্রিশিয়ান দ্বারা পূর্ণাঙ্গ সেটআপ',
        'এসি সার্ভিসিং টেকনিশিয়ান দ্বারা নিরাপদ এসি রিলোকেশন সমন্বয়',
        'মুভ-ইন ও মুভ-আউট ডিপ ক্লিনিংসহ রিল্যাক্সড হ্যান্ডওভার',
      ],
    },
    preset: {
      serviceCategory: 'home',
      propertySize: 'duplex',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: true, acCount: 3 },
    },
  },
  {
    id: 'pkg-office',
    name: { en: 'Corporate & Office Shifting Pack', bn: 'কর্পোরেট ও অফিস শিফটিং প্যাক' },
    audience: {
      en: 'SMEs, agencies & corporate offices',
      bn: 'এসএমই, এজেন্সি ও কর্পোরেট অফিস',
    },
    startingPrice: 20000,
    priceSuffix: '+',
    vehicleLabel: { en: '12–16 ft covered van', bn: '১২–১৬ ফিট কাভার্ড ভ্যান' },
    crewLabel: {
      en: 'Project supervisor + technical crew',
      bn: 'প্রজেক্ট সুপারভাইজার + টেকনিক্যাল টিম',
    },
    durationLabel: {
      en: 'Fri/Sat overnight option',
      bn: 'শুক্র/শনি ওভারনাইট সুবিধা',
    },
    inclusions: {
      en: [
        'Coded packing for PCs, monitors, servers & filing cabinets',
        'Workstation and conference table dismantling and setup',
        'Weekend or overnight execution to avoid business downtime',
        'Office AC relocation and post-move floor cleaning',
      ],
      bn: [
        'কম্পিউটার, মনিটর, সার্ভার ও ফাইল ক্যাবিনেটের কোডেড প্যাকিং',
        'ওয়ার্কস্টেশন ও কনফারেন্স টেবিল খোলা এবং পুনঃস্থাপন',
        'কাজের ক্ষতি না করে সাপ্তাহিক ছুটির দিনে বা রাতে শিফটিং',
        'অফিস এসি স্থানান্তর ও শিফটিং-পরবর্তী ফ্লোর ক্লিনিং',
      ],
    },
    preset: {
      serviceCategory: 'office',
      propertySize: 'office-small',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: true, acCount: 2 },
    },
  },
];

export const PROCESS_STEPS: {
  step: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    step: { en: '01', bn: '০১' },
    title: { en: 'Free Survey & Clear Quote', bn: 'ফ্রি সার্ভে ও স্বচ্ছ কোটেশন' },
    description: {
      en: 'Share your inventory via phone or WhatsApp. For larger homes and offices, our supervisor conducts a free visit to confirm the exact schedule and fixed quote.',
      bn: 'কল বা হোয়াটসঅ্যাপে আপনার বাসা/অফিসের মালামালের বিবরণ দিন। বড় বাসার ক্ষেত্রে আমাদের সুপারভাইজার ফ্রি ভিজিট করে চূড়ান্ত খরচ ও সময়সূচি নিশ্চিত করবেন।',
    },
  },
  {
    step: { en: '02', bn: '০২' },
    title: { en: 'Protected Packing & Dismantling', bn: 'সুরক্ষিত প্যাকিং ও ফার্নিচার খোলা' },
    description: {
      en: 'Our crew arrives on time with bubble wrap, corrugated sheets, and cartons. Carpenters and AC technicians safely dismantle furniture and appliances.',
      bn: 'নির্ধারিত সময়ে প্যাকিং টিম বাবল র‍্যাপ, করোগেটেড শিট ও কার্টন নিয়ে হাজির হয়। এক্সপার্ট কার্পেন্টার ও এসি টেকনিশিয়ান যত্নসহকারে সব খুলে প্যাক করেন।',
    },
  },
  {
    step: { en: '03', bn: '০৩' },
    title: { en: 'Safe Loading & Covered Transport', bn: 'নিরাপদ লোডিং ও কাভার্ড ট্রান্সপোর্ট' },
    description: {
      en: 'Under supervisor oversight, heavy and fragile items are stacked separately inside sealed covered vans to prevent scratches on Dhaka roads.',
      bn: 'সুপারভাইজারের তদারকিতে ভারী ও ভঙ্গুর জিনিস আলাদাভাবে কাভার্ড ভ্যানে সাজানো হয়, যাতে জ্যাম বা ভাঙা রাস্তাতেও কোনো স্ক্র্যাচ না পড়ে।',
    },
  },
  {
    step: { en: '04', bn: '০৪' },
    title: { en: 'Setup, AC & Clean Handover', bn: 'নতুন বাসায় সেটআপ, এসি ও ক্লিনিং' },
    description: {
      en: 'At your new address, every item is placed in the right room, furniture and ACs are reinstalled, and deep cleaning finishes the move completely stress-free.',
      bn: 'নতুন ঠিকানায় প্রতিটি আসবাব নির্দিষ্ট রুমে বসিয়ে, ফার্নিচার ও এসি ফিটিং করে এবং ক্লিনিং সম্পন্ন করে আপনাকে সম্পূর্ণ রিল্যাক্সে বাসা বুঝিয়ে দেওয়া হয়।',
    },
  },
];

export interface CustomerReview {
  id: string;
  name: LocalizedText;
  roleAndArea: LocalizedText;
  route: LocalizedText;
  serviceUsed: LocalizedText;
  quote: LocalizedText;
  outcome: LocalizedText;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: { en: 'Tanvir Ahmed', bn: 'তানভীর আহমেদ' },
    roleAndArea: {
      en: 'Banker · Uttara Sector 11 to Bashundhara R/A',
      bn: 'ব্যাংকার · উত্তরা সেক্টর ১১ থেকে বসুন্ধরা আবাসিক',
    },
    route: { en: 'Uttara → Bashundhara', bn: 'উত্তরা → বসুন্ধরা' },
    serviceUsed: {
      en: '3-Bed Flat Shifting + 2 ACs',
      bn: '৩ বেড ফ্ল্যাট শিফটিং + ২টি এসি',
    },
    quote: {
      en: 'Moving used to mean arguing with labor and finding scratches on furniture. packNgo’s supervisor stayed on-site the whole time and reinstalled our dining set, fridge, and both ACs cleanly.',
      bn: 'আগে বাসা বদল মানেই ছিল লেবারদের সাথে দরদাম আর ফার্নিচারে দাগ পড়া। packNgo-র সুপারভাইজার নিজে দাঁড়িয়ে থেকে পুরো ডাইনিং, ফ্রিজ আর দুটি এসি খুলে নতুন বাসায় বসিয়ে দিয়েছেন।',
    },
    outcome: {
      en: 'Complete 3-bed flat shifted and set up in 6 hours with zero damage',
      bn: 'কোনো ভাঙচুর ছাড়াই ৬ ঘণ্টায় পুরো ৩ বেডের বাসা সেটআপ সম্পন্ন',
    },
  },
  {
    id: 'rev-2',
    name: { en: 'Farzana Rahman', bn: 'ফারজানা রহমান' },
    roleAndArea: {
      en: 'Physician · Dhanmondi to Banani',
      bn: 'চিকিৎসক · ধানমন্ডি থেকে বনানী',
    },
    route: { en: 'Dhanmondi → Banani', bn: 'ধানমন্ডি → বনানী' },
    serviceUsed: {
      en: 'Full Packing + Move-in Deep Cleaning',
      bn: 'ফুল প্যাকিং + মুভ-ইন ডিপ ক্লিনিং',
    },
    quote: {
      en: 'Packing with a toddler felt overwhelming. Their team carefully bubble-wrapped every piece of crockery and glass, and handed over the new apartment spotless and deep cleaned.',
      bn: 'ছোট বাচ্চা নিয়ে বাসা গোছানো আমার জন্য খুব কঠিন ছিল। ওদের টিম ক্রোকারিজ আর গ্লাস আইটেমগুলো দারুণভাবে বাবল র‍্যাপ করেছে এবং নতুন ফ্ল্যাট ডিপ ক্লিন করে বুঝিয়ে দিয়েছে।',
    },
    outcome: {
      en: 'Entire family moved into a spotless home the very same day',
      bn: 'একই দিনে ক্লিনিংসহ সম্পূর্ণ পরিবার নতুন বাসায় উঠতে পেরেছে',
    },
  },
  {
    id: 'rev-3',
    name: { en: 'Mahmudul Hasan', bn: 'মাহমুদুল হাসান' },
    roleAndArea: {
      en: 'Operations Manager · Mirpur DOHS to Gulshan-1',
      bn: 'অপারেশনস ম্যানেজার · মিরপুর ডিওএইচএস থেকে গুলশান-১',
    },
    route: { en: 'Mirpur DOHS → Gulshan', bn: 'মিরপুর ডিওএইচএস → গুলশান' },
    serviceUsed: {
      en: 'Corporate Office Shifting (25 Workstations)',
      bn: 'কর্পোরেট অফিস শিফটিং (২৫ ওয়ার্কস্টেশন)',
    },
    quote: {
      en: 'They started Friday morning and had all 25 desks, IT servers, and 3 ACs running before Saturday evening. Our team walked in Sunday morning and worked without interruption.',
      bn: 'শুক্রবার সকালে কাজ শুরু করে শনিবার সন্ধ্যার আগেই ২৫টি ডেস্ক, আইটি সার্ভার ও ৩টি এসি নতুন অফিসে চালু করে দিয়েছে packNgo। রবিবার সকাল থেকে আমাদের টিম স্বাভাবিকভাবে কাজ করেছে।',
    },
    outcome: {
      en: 'Full weekend office relocation with zero lost work hours',
      bn: 'শূন্য কর্মঘণ্টা নষ্ট করে উইকেন্ডে সম্পূর্ণ অফিস রিলোকেশন',
    },
  },
];

export const FAQ_ITEMS: { question: LocalizedText; answer: LocalizedText }[] = [
  {
    question: {
      en: 'How far in advance should I book a move?',
      bn: 'শিফটিংয়ের কত দিন আগে বুকিং করতে হয়?',
    },
    answer: {
      en: 'Booking 2–3 days ahead makes it easier to lock in your preferred morning or afternoon slot. For urgent needs inside Dhaka, we can also dispatch a covered van and crew on the same day.',
      bn: 'সাধারণত শিফটিংয়ের ২–৩ দিন আগে বুকিং করলে আপনার পছন্দমতো সকাল বা দুপুরের স্লট নিশ্চিত করা সহজ হয়। তবে জরুরি প্রয়োজনে ঢাকা শহরের ভেতরে একই দিনেও (সেম-ডে) আমাদের টিম ও কাভার্ড ভ্যান পাঠানো সম্ভব।',
    },
  },
  {
    question: {
      en: 'Will my furniture stay safe in rain or heat?',
      bn: 'বৃষ্টির দিনে বা গরমে আসবাবপত্র কি নিরাপদ থাকবে?',
    },
    answer: {
      en: 'Yes. Our covered vans are fully waterproof and sealed. We also wrap furniture and electronics in stretch film and bubble wrap so rain and dust never reach your belongings.',
      bn: 'হ্যাঁ, আমাদের কাভার্ড ভ্যানগুলো সম্পূর্ণ ওয়াটারপ্রুফ ও সিল্ড বডি। পাশাপাশি ফার্নিচার ও ইলেকট্রনিক্স প্যাক করার সময় স্ট্রেচ ফিল্ম এবং বাবল র‍্যাপ ব্যবহার করা হয়, ফলে বৃষ্টির পানি বা ধুলাবালি ঢোকার কোনো ঝুঁকি থাকে না।',
    },
  },
  {
    question: {
      en: 'Do I need to hire separate technicians for beds, TVs, and ACs?',
      bn: 'খাট, আলমারি, টিভি ও এসি খোলার জন্য কি আলাদা মিস্ত্রি ডাকতে হবে?',
    },
    answer: {
      en: 'Not at all. packNgo has in-house carpenters, electricians, and AC technicians. Furniture dismantling, wall-mounted TV removal, and gas-lock AC uninstallation/re-installation are all handled by one coordinated team.',
      bn: 'একদমই না। packNgo-র নিজস্ব কার্পেন্টার, ইলেকট্রিশিয়ান ও এসি টেকনিশিয়ান রয়েছে। ফার্নিচার ডিসম্যান্টলিং, ওয়াল-মাউন্ট টিভি খোলা এবং গ্যাস লক করে এসি খোলা ও নতুন বাসায় ফিটিং—সবকিছুই একই টিমের তত্ত্বাবধানে করা হয়।',
    },
  },
  {
    question: {
      en: 'Are there any hidden charges beyond the estimate?',
      bn: 'এস্টিমেটরে দেখানো খরচের বাইরে কি কোনো লুকানো চার্জ থাকে?',
    },
    answer: {
      en: 'Our online estimator gives a realistic initial range. After confirming your inventory, floors, and distance by phone or free survey, we lock in a fixed quote—with zero unexpected extra demands at the end.',
      bn: 'আমাদের অনলাইন এস্টিমেটর আপনাকে বাস্তবসম্মত একটি প্রাথমিক ধারণা দেয়। ফোনে বা ফ্রি সার্ভেতে মালামাল, ফ্লোর ও দূরত্ব নিশ্চিত করার পর আমরা চূড়ান্ত ফিক্সড কোটেশন জানিয়ে দিই—কাজ শেষে কোনো অপ্রত্যাশিত বকশিশ বা লুকানো চার্জ দাবি করা হয় না।',
    },
  },
  {
    question: {
      en: 'Can I book AC servicing or deep cleaning on its own?',
      bn: 'শুধু এসি সার্ভিসিং বা শুধু ডিপ ক্লিনিং সার্ভিস কি নেওয়া যাবে?',
    },
    answer: {
      en: 'Yes, you can book standalone AC servicing, AC shifting, or move-in/move-out deep cleaning for your home or office without booking a full house shift.',
      bn: 'হ্যাঁ, বাসা বদল ছাড়াও আপনি আলাদাভাবে এসি সার্ভিসিং, এসি শিফটিং, কিংবা নতুন/পুরোনো বাসা ও অফিসের ডিপ ক্লিনিং সার্ভিস বুক করতে পারবেন।',
    },
  },
];

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export function formatDigits(value: string | number, lang: Language): string {
  return lang === 'bn' ? toBanglaDigits(value) : String(value);
}

export function formatBDT(amount: number, lang: Language = 'en'): string {
  const formatted = Math.round(amount).toLocaleString('en-IN');
  return `৳${lang === 'bn' ? toBanglaDigits(formatted) : formatted}`;
}

export function normalizeBangladeshPhone(input: string): string {
  const englishDigits = input
    .replace(/[০-৯]/g, (ch) => String(BANGLA_DIGITS.indexOf(ch)))
    .replace(/[^\d]/g, '');

  if (englishDigits.startsWith('880') && englishDigits.length === 13) {
    return englishDigits.slice(2);
  }
  return englishDigits;
}

export function validateBangladeshPhone(
  input: string,
  lang: Language = 'en',
): { valid: boolean; normalized: string; message?: string } {
  const normalized = normalizeBangladeshPhone(input);
  if (!normalized) {
    return {
      valid: false,
      normalized,
      message:
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার ১১ ডিজিটের মোবাইল নম্বর লিখুন।'
          : 'Please enter your 11-digit mobile number.',
    };
  }
  if (!/^01[3-9]\d{8}$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      message:
        lang === 'bn'
          ? 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01337511682 বা ০১৭XXXXXXXX)।'
          : 'Please enter a valid Bangladeshi mobile number (e.g., 01337511682).',
    };
  }
  return { valid: true, normalized };
}

export interface EstimateLineItem {
  label: string;
  amount: number;
}

export interface EstimateResult {
  minTotal: number;
  maxTotal: number;
  baseTotal: number;
  recommendedVehicle: string;
  recommendedCrew: string;
  estimatedTime: string;
  lineItems: EstimateLineItem[];
}

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategoryId, LocalizedText> = {
  home: { en: 'Home Shifting', bn: 'বাসা শিফটিং' },
  office: { en: 'Office Shifting', bn: 'অফিস শিফটিং' },
  transport: { en: 'Van & Labor Only', bn: 'শুধু গাড়ি ও লেবার' },
  'ac-cleaning': { en: 'AC & Cleaning', bn: 'এসি ও ক্লিনিং' },
};

export const PROPERTY_SIZE_OPTIONS: {
  id: PropertySizeId;
  label: LocalizedText;
  sublabel: LocalizedText;
  basePrice: number;
  vehicle: LocalizedText;
  crew: LocalizedText;
  duration: LocalizedText;
}[] = [
  {
    id: 'studio',
    label: { en: 'Bachelor / 1 Room', bn: 'ব্যাচেলর / ১ রুম' },
    sublabel: { en: '7 ft pickup · 2 movers', bn: '৭ ফিট পিকআপ · ২ লেবার' },
    basePrice: 3200,
    vehicle: { en: '7 ft Pickup Van (1 Ton)', bn: '৭ ফিট পিকআপ ভ্যান (১ টন)' },
    crew: { en: 'Driver + 2 skilled movers', bn: 'ড্রাইভার + ২ জন দক্ষ লেবার' },
    duration: { en: '3–4 hrs', bn: '৩–৪ ঘণ্টা' },
  },
  {
    id: '2bhk',
    label: { en: '2–3 Bedroom Flat', bn: '২–৩ বেডরুম ফ্ল্যাট' },
    sublabel: { en: '12 ft covered van · 4–5 crew', bn: '১২ ফিট কাভার্ড ভ্যান · ৪–৫ লেবার' },
    basePrice: 7200,
    vehicle: { en: '12 ft Covered Van (2 Ton)', bn: '১২ ফিট কাভার্ড ভ্যান (২ টন)' },
    crew: {
      en: '1 supervisor + 4–5 skilled movers',
      bn: '১ সুপারভাইজার + ৪–৫ জন দক্ষ লেবার',
    },
    duration: { en: '5–7 hrs', bn: '৫–৭ ঘণ্টা' },
  },
  {
    id: 'large-home',
    label: { en: 'Large Home (18,000+)', bn: 'বড় বাসা (১৮,০০০+)' },
    sublabel: { en: '14–16 ft van · 6 movers', bn: '১৪–১৬ ফিট ভ্যান · ৬ লেবার' },
    basePrice: 18000,
    vehicle: {
      en: '14–16 ft Large Covered Van (3–5 Ton)',
      bn: '১৪–১৬ ফিট বড় কাভার্ড ভ্যান (৩–৫ টন)',
    },
    crew: {
      en: '1 supervisor + 6 skilled movers',
      bn: '১ সুপারভাইজার + ৬ জন দক্ষ লেবার',
    },
    duration: { en: '1 full day', bn: '১ পূর্ণ দিন' },
  },
  {
    id: 'duplex',
    label: { en: 'Duplex Relax (25,000+)', bn: 'ডুপ্লেক্স রিল্যাক্স (২৫,০০০+)' },
    sublabel: { en: '16 ft van · 8 team members', bn: '১৬ ফিট ভ্যান · ৮ টিম মেম্বার' },
    basePrice: 25000,
    vehicle: {
      en: '16 ft Large Covered Van (Multi-trip)',
      bn: '১৬ ফিট বড় কাভার্ড ভ্যান (মাল্টি-ট্রিপ)',
    },
    crew: {
      en: 'Senior supervisor + 8 crew members',
      bn: 'সিনিয়র সুপারভাইজার + ৮ জন টিম',
    },
    duration: { en: '1–2 days (supervised)', bn: '১–২ দিন (সুপারভাইজড)' },
  },
  {
    id: 'office-small',
    label: { en: 'Office Shifting (20,000+)', bn: 'অফিস শিফটিং (২০,০০০+)' },
    sublabel: { en: '12–16 ft van · 6 crew members', bn: '১২–১৬ ফিট ভ্যান · ৬ টিম মেম্বার' },
    basePrice: 20000,
    vehicle: {
      en: '12–16 ft Sealed Covered Van',
      bn: '১২–১৬ ফিট সিল্ড কাভার্ড ভ্যান',
    },
    crew: {
      en: 'Project supervisor + 6 office movers',
      bn: 'প্রজেক্ট সুপারভাইজার + ৬ জন অফিস টিম',
    },
    duration: { en: '1 day (weekend option)', bn: '১ দিন (উইকেন্ড সুবিধা)' },
  },
  {
    id: 'office-large',
    label: { en: 'Large Office (25+ Seats)', bn: 'বড় কর্পোরেট অফিস (২৫+ সিট)' },
    sublabel: { en: '16 ft van · 8+ technical crew', bn: '১৬ ফিট ভ্যান · ৮+ টেকনিক্যাল টিম' },
    basePrice: 32000,
    vehicle: {
      en: '16 ft Large Covered Van (Multi-trip)',
      bn: '১৬ ফিট বড় কাভার্ড ভ্যান (মাল্টি-ট্রিপ)',
    },
    crew: {
      en: 'Project supervisor + 8+ technical crew',
      bn: 'প্রজেক্ট সুপারভাইজার + ৮+ টেকনিক্যাল টিম',
    },
    duration: { en: '1–2 days (weekend)', bn: '১–২ দিন (উইকেন্ড)' },
  },
];

export function calculateShiftingEstimate(
  state: EstimatorState,
  lang: Language = 'en',
): EstimateResult {
  const sizeConfig =
    PROPERTY_SIZE_OPTIONS.find((item) => item.id === state.propertySize) ?? PROPERTY_SIZE_OPTIONS[1];
  const lineItems: EstimateLineItem[] = [];

  if (state.serviceCategory === 'ac-cleaning') {
    const acUnits = Math.max(state.addons.acCount, 0);
    if (acUnits > 0) {
      lineItems.push({
        label:
          lang === 'bn'
            ? `এসি সার্ভিসিং / খোলা ও লাগানো (${toBanglaDigits(acUnits)}টি)`
            : `AC servicing / uninstall & reinstall (${acUnits})`,
        amount: acUnits * 1800,
      });
    }
    if (state.addons.deepCleaning || acUnits === 0) {
      const cleanCost =
        state.propertySize === 'studio'
          ? 2500
          : state.propertySize === '2bhk'
            ? 3800
            : state.propertySize === 'large-home'
              ? 5500
              : 7500;
      lineItems.push({
        label:
          lang === 'bn'
            ? `বাসা/অফিস ডিপ ক্লিনিং (${sizeConfig.label.bn})`
            : `Home / office deep cleaning (${sizeConfig.label.en})`,
        amount: cleanCost,
      });
    }
    const baseTotal = lineItems.reduce((sum, i) => sum + i.amount, 0);
    return {
      minTotal: Math.round((baseTotal * 0.92) / 100) * 100,
      maxTotal: Math.round((baseTotal * 1.12) / 100) * 100,
      baseTotal,
      recommendedVehicle:
        lang === 'bn' ? 'টেকনিশিয়ান ও ক্লিনিং টিম ভ্যান' : 'Technician & cleaning team van',
      recommendedCrew:
        lang === 'bn'
          ? 'এক্সপার্ট এসি টেকনিশিয়ান ও ক্লিনিং ক্রু'
          : 'Expert AC technician & cleaning crew',
      estimatedTime: lang === 'bn' ? '২–৫ ঘণ্টা' : '2–5 hrs',
      lineItems,
    };
  }

  // Vehicle + Core Crew Base
  const transportDiscountFactor = state.serviceCategory === 'transport' ? 0.72 : 1;
  const coreBase = Math.round((sizeConfig.basePrice * transportDiscountFactor) / 100) * 100;
  lineItems.push({
    label:
      lang === 'bn'
        ? `${SERVICE_CATEGORY_LABELS[state.serviceCategory].bn} ও গাড়ি (${sizeConfig.label.bn})`
        : `${SERVICE_CATEGORY_LABELS[state.serviceCategory].en} & van (${sizeConfig.label.en})`,
    amount: coreBase,
  });

  // Inter-district surcharge
  if (state.routeScope === 'interdistrict') {
    const interdistrictFee =
      state.propertySize === 'studio' ? 5500 : state.propertySize === '2bhk' ? 8500 : 12000;
    lineItems.push({
      label:
        lang === 'bn'
          ? 'আন্তঃজেলা (ঢাকার বাইরে) দূরপাল্লা রুট চার্জ'
          : 'Inter-district long-distance route charge',
      amount: interdistrictFee,
    });
  }

  // Floor / Non-lift labor charge
  let stairCharge = 0;
  if (!state.hasPickupLift && state.pickupFloor > 1) {
    stairCharge += (state.pickupFloor - 1) * 350;
  }
  if (!state.hasDropLift && state.dropFloor > 1) {
    stairCharge += (state.dropFloor - 1) * 350;
  }
  if (stairCharge > 0) {
    lineItems.push({
      label:
        lang === 'bn' ? 'লিফটবিহীন সিঁড়ি লেবার সাপোর্ট' : 'Non-lift stair carry labor',
      amount: stairCharge,
    });
  }

  // Add-ons
  if (state.addons.fullPacking) {
    const packingFee =
      state.propertySize === 'studio'
        ? 1200
        : state.propertySize === '2bhk'
          ? 2400
          : state.propertySize === 'large-home'
            ? 3800
            : 5000;
    lineItems.push({
      label:
        lang === 'bn'
          ? 'মাল্টি-লেয়ার প্যাকিং (বাবল র‍্যাপ, স্ট্রেচ ফিল্ম ও কার্টন)'
          : 'Multi-layer packing (bubble wrap, film & cartons)',
      amount: packingFee,
    });
  }

  if (state.addons.furnitureSetup) {
    const setupFee = state.propertySize === 'studio' ? 600 : 1400;
    lineItems.push({
      label:
        lang === 'bn'
          ? 'ফার্নিচার খোলা ও নতুন বাসায় ফিটিং'
          : 'Furniture dismantling & reassembly',
      amount: setupFee,
    });
  }

  if (state.addons.acCount > 0) {
    lineItems.push({
      label:
        lang === 'bn'
          ? `এসি আনইন্সটল ও রি-ইন্সটল (${toBanglaDigits(state.addons.acCount)}টি)`
          : `AC uninstall & reinstall (${state.addons.acCount})`,
      amount: state.addons.acCount * 2200,
    });
  }

  if (state.addons.deepCleaning) {
    const cleanFee =
      state.propertySize === 'studio' ? 2200 : state.propertySize === '2bhk' ? 3500 : 4800;
    lineItems.push({
      label:
        lang === 'bn'
          ? 'মুভ-ইন / মুভ-আউট ডিপ ক্লিনিং সার্ভিস'
          : 'Move-in / move-out deep cleaning',
      amount: cleanFee,
    });
  }

  const baseTotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const minTotal = Math.round((baseTotal * 0.95) / 100) * 100;
  const maxTotal = Math.round((baseTotal * 1.15) / 100) * 100;

  return {
    minTotal,
    maxTotal,
    baseTotal,
    recommendedVehicle: sizeConfig.vehicle[lang],
    recommendedCrew: sizeConfig.crew[lang],
    estimatedTime:
      state.routeScope === 'interdistrict'
        ? lang === 'bn'
          ? '১–২ দিন (দূরত্ব অনুযায়ী)'
          : '1–2 days (by distance)'
        : sizeConfig.duration[lang],
    lineItems,
  };
}

export function buildWhatsAppBookingUrl(params: {
  phoneTarget?: string;
  customerName?: string;
  customerPhone?: string;
  preferredDate?: string;
  referenceId?: string;
  notes?: string;
  state: EstimatorState;
  estimate: EstimateResult;
  lang?: Language;
}): string {
  const lang = params.lang ?? 'en';
  const target = params.phoneTarget ?? BRAND_INFO.primaryWhatsapp;
  const sizeObj =
    PROPERTY_SIZE_OPTIONS.find((item) => item.id === params.state.propertySize) ??
    PROPERTY_SIZE_OPTIONS[1];
  const pickupLabel = getAreaLabel(params.state.pickupAreaId, lang);
  const dropLabel = getAreaLabel(params.state.dropAreaId, lang);

  if (lang === 'bn') {
    const addonsList: string[] = [];
    if (params.state.addons.fullPacking) addonsList.push('ফুল প্যাকিং');
    if (params.state.addons.furnitureSetup) addonsList.push('ফার্নিচার খোলা ও সেটআপ');
    if (params.state.addons.acCount > 0) {
      addonsList.push(`এসি সার্ভিস (${toBanglaDigits(params.state.addons.acCount)}টি)`);
    }
    if (params.state.addons.deepCleaning) addonsList.push('ডিপ ক্লিনিং');

    const lines = [
      `আসসালামু আলাইকুম packNgo, আমি একটি শিফটিং কোটেশন / বুকিং করতে চাই।`,
      params.referenceId ? `রেফারেন্স আইডি: ${params.referenceId}` : null,
      params.customerName ? `নাম: ${params.customerName.trim()}` : null,
      params.customerPhone ? `মোবাইল: ${params.customerPhone.trim()}` : null,
      params.preferredDate ? `সম্ভাব্য তারিখ: ${params.preferredDate}` : null,
      `সেবা: ${SERVICE_CATEGORY_LABELS[params.state.serviceCategory].bn} (${sizeObj.label.bn})`,
      `রুট: ${pickupLabel} → ${dropLabel} (${params.state.routeScope === 'dhaka' ? 'ঢাকার ভেতরে' : 'আন্তঃজেলা'})`,
      `ফ্লোর: পিকআপ ${toBanglaDigits(params.state.pickupFloor)} তলা (${params.state.hasPickupLift ? 'লিফট আছে' : 'লিফট নেই'}), ড্রপ ${toBanglaDigits(params.state.dropFloor)} তলা (${params.state.hasDropLift ? 'লিফট আছে' : 'লিফট নেই'})`,
      addonsList.length > 0 ? `অতিরিক্ত সেবা: ${addonsList.join(', ')}` : null,
      `আনুমানিক হিসাব: ${formatBDT(params.estimate.minTotal, 'bn')} – ${formatBDT(params.estimate.maxTotal, 'bn')}`,
      params.notes?.trim() ? `অতিরিক্ত তথ্য: ${params.notes.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${target}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const addonsList: string[] = [];
  if (params.state.addons.fullPacking) addonsList.push('Full Packing');
  if (params.state.addons.furnitureSetup) addonsList.push('Furniture Setup');
  if (params.state.addons.acCount > 0) {
    addonsList.push(`AC Service (${params.state.addons.acCount})`);
  }
  if (params.state.addons.deepCleaning) addonsList.push('Deep Cleaning');

  const lines = [
    `Hello packNgo, I would like to request a shifting quote / booking.`,
    params.referenceId ? `Reference ID: ${params.referenceId}` : null,
    params.customerName ? `Name: ${params.customerName.trim()}` : null,
    params.customerPhone ? `Phone: ${params.customerPhone.trim()}` : null,
    params.preferredDate ? `Preferred Date: ${params.preferredDate}` : null,
    `Service: ${SERVICE_CATEGORY_LABELS[params.state.serviceCategory].en} (${sizeObj.label.en})`,
    `Route: ${pickupLabel} → ${dropLabel} (${params.state.routeScope === 'dhaka' ? 'Inside Dhaka' : 'Inter-district'})`,
    `Floors: Pickup Floor ${params.state.pickupFloor} (${params.state.hasPickupLift ? 'Lift' : 'No lift'}), Drop Floor ${params.state.dropFloor} (${params.state.hasDropLift ? 'Lift' : 'No lift'})`,
    addonsList.length > 0 ? `Add-ons: ${addonsList.join(', ')}` : null,
    `Estimated Range: ${formatBDT(params.estimate.minTotal, 'en')} – ${formatBDT(params.estimate.maxTotal, 'en')}`,
    params.notes?.trim() ? `Notes: ${params.notes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${target}?text=${encodeURIComponent(lines.join('\n'))}`;
}
