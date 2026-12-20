import heroCrewImg from '../assets/images/hero_shifting_crew_1796041039775.jpg';
import acTechnicianImg from '../assets/images/service_ac_technician_1796041039784.jpg';
import packingCleaningImg from '../assets/images/service_packing_cleaning_1796041037437.jpg';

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
  serviceHours: 'প্রতিদিন সকাল ৮টা – রাত ১১টা (সপ্তাহে ৭ দিন)',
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

export interface EstimatorState {
  serviceCategory: ServiceCategoryId;
  propertySize: PropertySizeId;
  routeScope: RouteScopeId;
  pickupArea: string;
  dropArea: string;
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
  pickupArea: 'উত্তরা (সব সেক্টর)',
  dropArea: 'বসুন্ধরা আবাসিক',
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
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  usesTruckBrandArt?: boolean;
  actionLabel: string;
  presetPatch: Partial<EstimatorState>;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'home-office-shifting',
    number: '০১',
    title: 'বাসা ও অফিস শিফটিং',
    subtitle: 'সুপারভাইজার নিয়ন্ত্রিত এন্ড-টু-এন্ড স্থানান্তর',
    description:
      'ব্যাচেলর রুম থেকে শুরু করে বড় ফ্যামিলি ফ্ল্যাট কিংবা কর্পোরেট অফিস—প্রফেশনাল সুপারভাইজারের তত্ত্বাবধানে খাট, আলমারি, সোফা ও আইটি ইকুইপমেন্ট খুলে নতুন ঠিকানায় নিখুঁতভাবে সেট করে দেওয়া হয়।',
    highlights: [
      'প্রতিটি শিফটিংয়ে ডেডিকেটেড টিম সুপারভাইজার',
      'ফার্নিচার ও ওয়ার্কস্টেশন খোলা এবং পুনরায় ফিটিং',
      'ফ্রিজ, টিভি, ওয়াশিং মেশিন ও কাচের জিনিসে বাড়তি সুরক্ষা',
      'সপ্তাহান্তে বা ছুটির দিনে অফিস শিফটিংয়ের সুবিধা',
    ],
    image: BRAND_INFO.images.heroCrew,
    imageAlt: 'প্যাকএনগো টিমের সদস্যরা ঢাকায় বাসার ফার্নিচার ও কার্টন নিরাপদে প্যাকিং করছেন',
    actionLabel: 'বাসা/অফিস শিফটিং হিসাব করুন',
    presetPatch: {
      serviceCategory: 'home',
      propertySize: '2bhk',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: false, acCount: 1 },
    },
  },
  {
    id: 'safe-transportation',
    number: '০২',
    title: 'সেফ ট্রান্সপোর্টেশন',
    subtitle: 'ঢাকা ও সারাদেশে কাভার্ড ভ্যান ও পিকআপ',
    description:
      'রোদ, বৃষ্টি ও ধুলোবালি থেকে সম্পূর্ণ সুরক্ষিত নিজস্ব কাভার্ড ভ্যান এবং ৭ ফিট থেকে ১৬ ফিট পর্যন্ত পিকআপ। অভিজ্ঞ ড্রাইভার ও প্রশিক্ষিত হেল্পার টিমের মাধ্যমে নির্ধারিত সময়ে নিরাপদ ডেলিভারি।',
    highlights: [
      'ওয়াটারপ্রুফ কাভার্ড ভ্যান ও শক-সেফ লোডিং ব্যবস্থা',
      'ঢাকার সরু গলির জন্য ৭ ফিট পিকআপ এবং বড় বাসার জন্য ১২–১৬ ফিট ভ্যান',
      'ঢাকার ভেতরে ও দেশের ৬৪ জেলায় আন্তঃজেলা ট্রান্সপোর্ট',
      'আগে থেকে নির্ধারিত স্বচ্ছ ভাড়া, কোনো লুকানো চার্জ নেই',
    ],
    usesTruckBrandArt: true,
    actionLabel: 'গাড়ির ভাড়া হিসাব করুন',
    presetPatch: {
      serviceCategory: 'transport',
      propertySize: 'studio',
      addons: { fullPacking: false, furnitureSetup: false, deepCleaning: false, acCount: 0 },
    },
  },
  {
    id: 'ac-servicing',
    number: '০৩',
    title: 'এসি সার্ভিসিং ও ইন্সটলেশন',
    subtitle: 'এক্সপার্ট টেকনিশিয়ান দ্বারা নিরাপদ হ্যান্ডলিং',
    description:
      'বাসা বদলের সময় এসি খোলার ভুলে গ্যাস লিক বা কম্প্রেসার ক্ষতির ঝুঁকি থাকে। আমাদের নিজস্ব এসি টেকনিশিয়ান গ্যাস লক করে এসি খোলা, মাস্টার ওয়াশ, গ্যাস চেক এবং নতুন বাসায় সুন্দরভাবে ফিটিং করে দেন।',
    highlights: [
      'গ্যাস লক পদ্ধতিতে নিরাপদ এসি আনইন্সটলেশন ও রি-ইন্সটলেশন',
      'ইনডোর ও আউটডোর হাই-প্রেশার জেট ও মাস্টার ওয়াশ',
      'কপার পাইপ, ড্রেন লাইন ও গ্যাস প্রেশার চেকআপ',
      'শিফটিংয়ের দিনেই একই টিমের সাথে সমন্বিত এসি সাপোর্ট',
    ],
    image: BRAND_INFO.images.acTechnician,
    imageAlt: 'প্যাকএনগো এসি টেকনিশিয়ান আধুনিক অ্যাপার্টমেন্টে স্প্লিট এসি সার্ভিসিং করছেন',
    actionLabel: 'এসি সার্ভিস যোগ করুন',
    presetPatch: {
      serviceCategory: 'ac-cleaning',
      addons: { fullPacking: false, furnitureSetup: false, deepCleaning: false, acCount: 2 },
    },
  },
  {
    id: 'packing-cleaning',
    number: '০৪',
    title: 'প্যাকিং, আনপ্যাকিং ও ক্লিনিং',
    subtitle: 'মাল্টি-লেয়ার প্যাকিং এবং মুভ-ইন ডিপ ক্লিনিং',
    description:
      'মানসম্মত বাবল র‍্যাপ, স্ট্রেচ ফিল্ম, করোগেটেড রোল ও হেভি-ডিউটি কার্টনে আপনার প্রতিটি আসবাব প্যাক করা হয়। নতুন বাসায় ওঠার আগে বা পুরোনো বাসা ছাড়ার পর সম্পূর্ণ ডিপ ক্লিনিং করে ঘর ঝকঝকে বুঝিয়ে দেওয়া হয়।',
    highlights: [
      'বাবল র‍্যাপ, ফোম শিট, স্ট্রেচ র‍্যাপ ও মজবুত কার্টন সাপ্লাই',
      'রুম অনুযায়ী মার্কিং ও নিরাপদ আনপ্যাকিং সাপোর্ট',
      'কিচেন, বাথরুম, ফ্লোর ও গ্লাস মুভ-ইন/মুভ-আউট ডিপ ক্লিনিং',
      'প্যাকিং বর্জ্য ও কার্টন গুছিয়ে পরিষ্কার হ্যান্ডওভার',
    ],
    image: BRAND_INFO.images.packingCleaning,
    imageAlt: 'মজবুত মুভিং কার্টন, বাবল র‍্যাপ এবং নতুন বাসার ঝকঝকে ডিপ ক্লিনিং প্রস্তুতি',
    actionLabel: 'প্যাকিং ও ক্লিনিং যোগ করুন',
    presetPatch: {
      serviceCategory: 'home',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: true, acCount: 1 },
    },
  },
];

export interface FleetVehicle {
  id: string;
  name: string;
  capacity: string;
  dimensions: string;
  idealFor: string;
  startingPrice: number;
  crewIncluded: string;
  svgType: 'pickup-7ft' | 'covered-12ft' | 'covered-16ft';
  features: string[];
  presetSize: PropertySizeId;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'pickup-7ft',
    name: '৭ ফিট পিকআপ / মিনি ভ্যান',
    capacity: '১ টন (সর্বোচ্চ ১,০০০ কেজি)',
    dimensions: 'দৈর্ঘ্য ৭ ফিট · প্রস্থ ৪.৫ ফিট',
    idealFor: 'ব্যাচেলর রুম, স্টুডিও ফ্ল্যাট বা অল্প ফার্নিচার',
    startingPrice: 2500,
    crewIncluded: 'ড্রাইভার + ২ জন দক্ষ হেল্পার (ঐচ্ছিক)',
    svgType: 'pickup-7ft',
    features: [
      'ঢাকার সরু গলি ও ছোট পার্কিংয়ে সহজে প্রবেশযোগ্য',
      '১টি খাট, ১টি ফ্রিজ, টেবিল-চেয়ার ও ১০–১৫টি কার্টনের জন্য উপযুক্ত',
      'বৃষ্টি সুরক্ষার জন্য ত্রিপল বা কাভার্ড বডি অপশন',
    ],
    presetSize: 'studio',
  },
  {
    id: 'covered-12ft',
    name: '১২ ফিট কাভার্ড ভ্যান',
    capacity: '২ টন (সর্বোচ্চ ২,০০০ কেজি)',
    dimensions: 'দৈর্ঘ্য ১২ ফিট · প্রস্থ ৬ ফিট · উচ্চতা ৬.৫ ফিট',
    idealFor: '২ থেকে ৩ বেডরুমের পূর্ণাঙ্গ ফ্যামিলি ফ্ল্যাট',
    startingPrice: 4800,
    crewIncluded: 'সুপারভাইজার + ৪ জন প্রশিক্ষিত লেবার টিম',
    svgType: 'covered-12ft',
    features: [
      'সম্পূর্ণ সিল্ড ওয়াটারপ্রুফ কাভার্ড বডি (রোদ-বৃষ্টিতে ১০০% নিরাপদ)',
      'খাট, আলমারি, সোফা সেট, ডাইনিং ও সব ইলেকট্রনিক্স এক ট্রিপেই',
      'ঢাকার ভেতরে সবচেয়ে জনপ্রিয় ফ্যামিলি শিফটিং ভ্যান',
    ],
    presetSize: '2bhk',
  },
  {
    id: 'covered-16ft',
    name: '১৪–১৬ ফিট বড় কাভার্ড ভ্যান',
    capacity: '৩ থেকে ৫ টন',
    dimensions: 'দৈর্ঘ্য ১৪–১৬ ফিট · প্রস্থ ৭ ফিট · উচ্চতা ৭.৫ ফিট',
    idealFor: 'বড় বাসা, ডুপ্লেক্স, কর্পোরেট অফিস ও আন্তঃজেলা শিফটিং',
    startingPrice: 7800,
    crewIncluded: 'সিনিয়র সুপারভাইজার + ৬ জন লেবার ও টেকনিশিয়ান',
    svgType: 'covered-16ft',
    features: [
      'এক ট্রিপে বড় অ্যাপার্টমেন্ট বা অফিসের সব মালামাল পরিবহন',
      'ঢাকা থেকে চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা ও ৬৪ জেলায় রুট',
      'ভেতরে হুক ও বেল্ট লক সিস্টেমে ভারী ফার্নিচার সুরক্ষিত থাকে',
    ],
    presetSize: 'duplex',
  },
];

export interface ShiftingPackage {
  id: string;
  name: string;
  audience: string;
  startingPrice: number;
  priceSuffix?: string;
  vehicleLabel: string;
  crewLabel: string;
  durationLabel: string;
  featured?: boolean;
  inclusions: string[];
  preset: Partial<EstimatorState>;
}

export const SHIFTING_PACKAGES: ShiftingPackage[] = [
  {
    id: 'pkg-studio',
    name: 'ব্যাচেলর / ১ রুম স্মার্ট প্যাক',
    audience: 'শিক্ষার্থী, ব্যাচেলর ও ছোট স্টুডিও ফ্ল্যাট',
    startingPrice: 3800,
    priceSuffix: '+',
    vehicleLabel: '৭ ফিট পিকআপ ভ্যান',
    crewLabel: '২ জন দক্ষ লেবার',
    durationLabel: '৩–৪ ঘণ্টা',
    inclusions: [
      '৭ ফিট পিকআপ ভ্যান ও অভিজ্ঞ ড্রাইভার',
      'লোডিং এবং আনলোডিংয়ের জন্য ২ জন লেবার',
      'ফ্রিজ ও টিভির জন্য বেসিক বাবল প্রটেকশন',
      '১টি খাট খোলা ও নতুন রুমে সেট করে দেওয়া',
    ],
    preset: {
      serviceCategory: 'home',
      propertySize: 'studio',
      addons: { fullPacking: false, furnitureSetup: true, deepCleaning: false, acCount: 0 },
    },
  },
  {
    id: 'pkg-family',
    name: 'ফ্যামিলি ২–৩ বেডরুম কমপ্লিট',
    audience: 'সবচেয়ে জনপ্রিয় · সম্পূর্ণ টেনশনমুক্ত বাসা বদল',
    startingPrice: 8900,
    priceSuffix: '+',
    vehicleLabel: '১২ ফিট কাভার্ড ভ্যান',
    crewLabel: '১ সুপারভাইজার + ৪–৫ লেবার',
    durationLabel: '৫–৭ ঘণ্টা',
    featured: true,
    inclusions: [
      '১২ ফিট ওয়াটারপ্রুফ কাভার্ড ভ্যান',
      'ডেডিকেটেড সুপারভাইজার ও ৪–৫ জনের দক্ষ লেবার টিম',
      'বাবল র‍্যাপ, স্ট্রেচ ফিল্ম ও কার্টনসহ ফুল প্যাকিং',
      'সব খাট, আলমারি ও ডাইনিং টেবিল খোলা এবং পুনরায় ফিটিং',
      'ঐচ্ছিক এসি খোলা-লাগানো ও বাসা ক্লিনিং যুক্ত করার সুবিধা',
    ],
    preset: {
      serviceCategory: 'home',
      propertySize: '2bhk',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: false, acCount: 1 },
    },
  },
  {
    id: 'pkg-large-home',
    name: 'বড় বাসা শিফটিং প্যাক',
    audience: '৩–৪+ বেডরুম বড় ফ্যামিলি অ্যাপার্টমেন্ট',
    startingPrice: 18000,
    priceSuffix: '+',
    vehicleLabel: '১৪–১৬ ফিট বড় কাভার্ড ভ্যান',
    crewLabel: '১ সুপারভাইজার + ৬ লেবার + কার্পেন্টার',
    durationLabel: '১ পূর্ণ দিন',
    inclusions: [
      '১৪–১৬ ফিট বড় ওয়াটারপ্রুফ কাভার্ড ভ্যান',
      'বাবল র‍্যাপ, করোগেটেড রোল ও হেভি কার্টনে সম্পূর্ণ প্যাকিং',
      'ভারী খাট, কেবিনেট, শোকেস ও ডাইনিং খোলা এবং ফিটিং',
      'রুম অনুযায়ী আনপ্যাকিং ও ফার্নিচার সাজিয়ে দেওয়া',
    ],
    preset: {
      serviceCategory: 'home',
      propertySize: 'large-home',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: false, acCount: 2 },
    },
  },
  {
    id: 'pkg-duplex-relax',
    name: 'ডুপ্লেক্স রিল্যাক্স প্যাক',
    audience: 'ডুপ্লেক্স ও লাক্সারি বাসার এন্ড-টু-এন্ড সলিউশন',
    startingPrice: 25000,
    priceSuffix: '+',
    vehicleLabel: '১৬ ফিট ভ্যান (প্রয়োজনে মাল্টি-ট্রিপ)',
    crewLabel: 'সিনিয়র সুপারভাইজার + ৮ টিম মেম্বার',
    durationLabel: '১–২ দিন (সুপারভাইজড)',
    inclusions: [
      'মাল্টি-লেয়ার প্রিমিয়াম প্যাকিং ও কাচের জিনিসে স্পেশাল কেয়ার',
      'এক্সপার্ট কার্পেন্টার ও ইলেকট্রিশিয়ান দ্বারা পূর্ণাঙ্গ সেটআপ',
      'এসি সার্ভিসিং টেকনিশিয়ান দ্বারা নিরাপদ এসি রিলোকেশন সমন্বয়',
      'মুভ-ইন ও মুভ-আউট ডিপ ক্লিনিংসহ রিল্যাক্সড হ্যান্ডওভার',
    ],
    preset: {
      serviceCategory: 'home',
      propertySize: 'duplex',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: true, acCount: 3 },
    },
  },
  {
    id: 'pkg-office',
    name: 'কর্পোরেট ও অফিস শিফটিং প্যাক',
    audience: 'এসএমই, এজেন্সি ও কর্পোরেট অফিস',
    startingPrice: 20000,
    priceSuffix: '+',
    vehicleLabel: '১২–১৬ ফিট কাভার্ড ভ্যান',
    crewLabel: 'প্রজেক্ট সুপারভাইজার + টেকনিক্যাল টিম',
    durationLabel: 'শুক্র/শনি ওভারনাইট সুবিধা',
    inclusions: [
      'কম্পিউটার, মনিটর, সার্ভার ও ফাইল ক্যাবিনেটের কোডেড প্যাকিং',
      'ওয়ার্কস্টেশন ও কনফারেন্স টেবিল খোলা এবং পুনঃস্থাপন',
      'কাজের ক্ষতি না করে সাপ্তাহিক ছুটির দিনে বা রাতে শিফটিং',
      'অফিস এসি স্থানান্তর ও শিফটিং-পরবর্তী ফ্লোর ক্লিনিং',
    ],
    preset: {
      serviceCategory: 'office',
      propertySize: 'office-small',
      addons: { fullPacking: true, furnitureSetup: true, deepCleaning: true, acCount: 2 },
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: '০১',
    title: 'ফ্রি সার্ভে ও স্বচ্ছ কোটেশন',
    description:
      'কল বা হোয়াটসঅ্যাপে আপনার বাসা/অফিসের মালামালের বিবরণ দিন। বড় বাসার ক্ষেত্রে আমাদের সুপারভাইজার ফ্রি ভিজিট করে চূড়ান্ত খরচ ও সময়সূচি নিশ্চিত করবেন।',
  },
  {
    step: '০২',
    title: 'সুরক্ষিত প্যাকিং ও ফার্নিচার খোলা',
    description:
      'নির্ধারিত সময়ে প্যাকিং টিম বাবল র‍্যাপ, করোগেটেড শিট ও কার্টন নিয়ে হাজির হয়। এক্সপার্ট কার্পেন্টার ও এসি টেকনিশিয়ান যত্নসহকারে সব খুলে প্যাক করেন।',
  },
  {
    step: '০৩',
    title: 'নিরাপদ লোডিং ও কাভার্ড ট্রান্সপোর্ট',
    description:
      'সুপারভাইজারের তদারকিতে ভারী ও ভঙ্গুর জিনিস আলাদাভাবে কাভার্ড ভ্যানে সাজানো হয়, যাতে জ্যাম বা ভাঙা রাস্তাতেও কোনো স্ক্র্যাচ না পড়ে।',
  },
  {
    step: '০৪',
    title: 'নতুন বাসায় সেটআপ, এসি ও ক্লিনিং',
    description:
      'নতুন ঠিকানায় প্রতিটি আসবাব নির্দিষ্ট রুমে বসিয়ে, ফার্নিচার ও এসি ফিটিং করে এবং ক্লিনিং সম্পন্ন করে আপনাকে সম্পূর্ণ রিল্যাক্সে বাসা বুঝিয়ে দেওয়া হয়।',
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  roleAndArea: string;
  route: string;
  serviceUsed: string;
  quote: string;
  outcome: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'তানভীর আহমেদ',
    roleAndArea: 'ব্যাংকার · উত্তরা সেক্টর ১১ থেকে বসুন্ধরা আবাসিক',
    route: 'উত্তরা → বসুন্ধরা',
    serviceUsed: '৩ বেড ফ্ল্যাট শিফটিং + ২টি এসি',
    quote:
      'আগে বাসা বদল মানেই ছিল লেবারদের সাথে দরদাম আর ফার্নিচারে দাগ পড়া। packNgo-র সুপারভাইজার নিজে দাঁড়িয়ে থেকে পুরো ডাইনিং, ফ্রিজ আর দুটি এসি খুলে নতুন বাসায় বসিয়ে দিয়েছেন।',
    outcome: 'কোনো ভাঙচুর ছাড়াই ৬ ঘণ্টায় পুরো ৩ বেডের বাসা সেটআপ সম্পন্ন',
  },
  {
    id: 'rev-2',
    name: 'ফারজানা রহমান',
    roleAndArea: 'চিকিৎসক · ধানমন্ডি থেকে বনানী',
    route: 'ধানমন্ডি → বনানী',
    serviceUsed: 'ফুল প্যাকিং + মুভ-ইন ডিপ ক্লিনিং',
    quote:
      'ছোট বাচ্চা নিয়ে বাসা গোছানো আমার জন্য খুব কঠিন ছিল। ওদের টিম ক্রোকারিজ আর গ্লাস আইটেমগুলো দারুণভাবে বাবল র‍্যাপ করেছে এবং নতুন ফ্ল্যাট ডিপ ক্লিন করে বুঝিয়ে দিয়েছে।',
    outcome: 'একই দিনে ক্লিনিংসহ সম্পূর্ণ পরিবার নতুন বাসায় উঠতে পেরেছে',
  },
  {
    id: 'rev-3',
    name: 'মাহমুদুল হাসান',
    roleAndArea: 'অপারেশনস ম্যানেজার · মিরপুর ডিওএইচএস থেকে গুলশান-১',
    route: 'মিরপুর ডিওএইচএস → গুলশান',
    serviceUsed: 'কর্পোরেট অফিস শিফটিং (২৫ ওয়ার্কস্টেশন)',
    quote:
      'শুক্রবার সকালে কাজ শুরু করে শনিবার সন্ধ্যার আগেই ২৫টি ডেস্ক, আইটি সার্ভার ও ৩টি এসি নতুন অফিসে চালু করে দিয়েছে packNgo। রবিবার সকাল থেকে আমাদের টিম স্বাভাবিকভাবে কাজ করেছে।',
    outcome: 'শূন্য কর্মঘণ্টা নষ্ট করে উইকেন্ডে সম্পূর্ণ অফিস রিলোকেশন',
  },
];

export interface ServiceZone {
  zone: 'ঢাকা উত্তর' | 'ঢাকা দক্ষিণ' | 'নতুন শহর ও পার্শ্ববর্তী' | 'আন্তঃজেলা (সারাদেশ)';
  areas: string[];
}

export const SERVICE_ZONES: ServiceZone[] = [
  {
    zone: 'ঢাকা উত্তর',
    areas: [
      'উত্তরা (সব সেক্টর)',
      'বসুন্ধরা আবাসিক',
      'গুলশান ১ ও ২',
      'বনানী',
      'বারিধারা ও ডিওএইচএস',
      'মিরপুর ও ডিওএইচএস',
      'মহাখালী ও নিকেতন',
      'বাড্ডা ও আফতাবনগর',
      'নিকুঞ্জ ও খিলক্ষেত',
      'মোহাম্মদপুর ও লালমাটিয়া',
    ],
  },
  {
    zone: 'ঢাকা দক্ষিণ',
    areas: [
      'ধানমন্ডি',
      'কলাবাগান ও পান্থপথ',
      'গ্রীন রোড ও এলিফ্যান্ট রোড',
      'মতিঝিল ও পল্টন',
      'শান্তিনগর ও মালিবাগ',
      'মগবাজার ও ইস্কাটন',
      'রামপুরা ও বনশ্রী',
      'খিলগাঁও ও বাসাবো',
      'ওয়ারী ও পুরান ঢাকা',
      'যাত্রাবাড়ী ও জুরাইন',
    ],
  },
  {
    zone: 'নতুন শহর ও পার্শ্ববর্তী',
    areas: [
      'পূর্বাচল ৩০০ ফিট',
      'জলসিঁড়ি আবাসন',
      'টঙ্গী ও গাজীপুর',
      'সাভার ও আশুলিয়া',
      'নারায়ণগঞ্জ',
      'কেরানীগঞ্জ',
    ],
  },
  {
    zone: 'আন্তঃজেলা (সারাদেশ)',
    areas: [
      'চট্টগ্রাম',
      'সিলেট',
      'রাজশাহী',
      'খুলনা',
      'কুমিল্লা',
      'ময়মনসিংহ',
      'বগুড়া',
      'রংপুর ও বরিশাল',
    ],
  },
];

export const ALL_POPULAR_AREAS = SERVICE_ZONES.flatMap((z) => z.areas);

export const FAQ_ITEMS = [
  {
    question: 'শিফটিংয়ের কত দিন আগে বুকিং করতে হয়?',
    answer:
      'সাধারণত শিফটিংয়ের ২–৩ দিন আগে বুকিং করলে আপনার পছন্দমতো সকাল বা দুপুরের স্লট নিশ্চিত করা সহজ হয়। তবে জরুরি প্রয়োজনে ঢাকা শহরের ভেতরে একই দিনেও (সেম-ডে) আমাদের টিম ও কাভার্ড ভ্যান পাঠানো সম্ভব।',
  },
  {
    question: 'বৃষ্টির দিনে বা গরমে আসবাবপত্র কি নিরাপদ থাকবে?',
    answer:
      'হ্যাঁ, আমাদের কাভার্ড ভ্যানগুলো সম্পূর্ণ ওয়াটারপ্রুফ ও সিল্ড বডি। পাশাপাশি ফার্নিচার ও ইলেকট্রনিক্স প্যাক করার সময় স্ট্রেচ ফিল্ম এবং বাবল র‍্যাপ ব্যবহার করা হয়, ফলে বৃষ্টির পানি বা ধুলাবালি ঢোকার কোনো ঝুঁকি থাকে না।',
  },
  {
    question: 'খাট, আলমারি, টিভি ও এসি খোলার জন্য কি আলাদা মিস্ত্রি ডাকতে হবে?',
    answer:
      'একদমই না। packNgo-র নিজস্ব কার্পেন্টার, ইলেকট্রিশিয়ান ও এসি টেকনিশিয়ান রয়েছে। ফার্নিচার ডিসম্যান্টলিং, ওয়াল-মাউন্ট টিভি খোলা এবং গ্যাস লক করে এসি খোলা ও নতুন বাসায় ফিটিং—সবকিছুই একই টিমের তত্ত্বাবধানে করা হয়।',
  },
  {
    question: 'এস্টিমেটরে দেখানো খরচের বাইরে কি কোনো লুকানো চার্জ থাকে?',
    answer:
      'আমাদের অনলাইন এস্টিমেটর আপনাকে বাস্তবসম্মত একটি প্রাথমিক ধারণা দেয়। ফোনে বা ফ্রি সার্ভেতে মালামাল, ফ্লোর ও দূরত্ব নিশ্চিত করার পর আমরা চূড়ান্ত ফিক্সড কোটেশন জানিয়ে দিই—কাজ শেষে কোনো অপ্রত্যাশিত বকশিশ বা লুকানো চার্জ দাবি করা হয় না।',
  },
  {
    question: 'শুধু এসি সার্ভিসিং বা শুধু ডিপ ক্লিনিং সার্ভিস কি নেওয়া যাবে?',
    answer:
      'হ্যাঁ, বাসা বদল ছাড়াও আপনি আলাদাভাবে এসি সার্ভিসিং, এসি শিফটিং, কিংবা নতুন/পুরোনো বাসা ও অফিসের ডিপ ক্লিনিং সার্ভিস বুক করতে পারবেন।',
  },
];

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export function formatBDT(amount: number): string {
  const formatted = Math.round(amount).toLocaleString('en-IN');
  return `৳${toBanglaDigits(formatted)}`;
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

export function validateBangladeshPhone(input: string): { valid: boolean; normalized: string; message?: string } {
  const normalized = normalizeBangladeshPhone(input);
  if (!normalized) {
    return { valid: false, normalized, message: 'অনুগ্রহ করে আপনার ১১ ডিজিটের মোবাইল নম্বর লিখুন।' };
  }
  if (!/^01[3-9]\d{8}$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      message: 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01337511682 বা ০১৭XXXXXXXX)।',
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

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategoryId, string> = {
  home: 'বাসা শিফটিং',
  office: 'অফিস শিফটিং',
  transport: 'শুধু গাড়ি ও লেবার',
  'ac-cleaning': 'এসি ও ক্লিনিং',
};

export const PROPERTY_SIZE_OPTIONS: {
  id: PropertySizeId;
  label: string;
  sublabel: string;
  basePrice: number;
  vehicle: string;
  crew: string;
  duration: string;
}[] = [
  {
    id: 'studio',
    label: 'ব্যাচেলর / ১ রুম',
    sublabel: '৭ ফিট পিকআপ · ২ লেবার',
    basePrice: 3200,
    vehicle: '৭ ফিট পিকআপ ভ্যান (১ টন)',
    crew: 'ড্রাইভার + ২ জন দক্ষ লেবার',
    duration: '৩–৪ ঘণ্টা',
  },
  {
    id: '2bhk',
    label: '২–৩ বেডরুম ফ্ল্যাট',
    sublabel: '১২ ফিট কাভার্ড ভ্যান · ৪–৫ লেবার',
    basePrice: 7200,
    vehicle: '১২ ফিট কাভার্ড ভ্যান (২ টন)',
    crew: '১ সুপারভাইজার + ৪–৫ জন দক্ষ লেবার',
    duration: '৫–৭ ঘণ্টা',
  },
  {
    id: 'large-home',
    label: 'বড় বাসা (১৮,০০০+)',
    sublabel: '১৪–১৬ ফিট ভ্যান · ৬ লেবার',
    basePrice: 18000,
    vehicle: '১৪–১৬ ফিট বড় কাভার্ড ভ্যান (৩–৫ টন)',
    crew: '১ সুপারভাইজার + ৬ জন দক্ষ লেবার',
    duration: '১ পূর্ণ দিন',
  },
  {
    id: 'duplex',
    label: 'ডুপ্লেক্স রিল্যাক্স (২৫,০০০+)',
    sublabel: '১৬ ফিট ভ্যান · ৮ টিম মেম্বার',
    basePrice: 25000,
    vehicle: '১৬ ফিট বড় কাভার্ড ভ্যান (মাল্টি-ট্রিপ)',
    crew: 'সিনিয়র সুপারভাইজার + ৮ জন টিম',
    duration: '১–২ দিন (সুপারভাইজড)',
  },
  {
    id: 'office-small',
    label: 'অফিস শিফটিং (২০,০০০+)',
    sublabel: '১২–১৬ ফিট ভ্যান · ৬ টিম মেম্বার',
    basePrice: 20000,
    vehicle: '১২–১৬ ফিট সিল্ড কাভার্ড ভ্যান',
    crew: 'প্রজেক্ট সুপারভাইজার + ৬ জন অফিস টিম',
    duration: '১ দিন (উইকেন্ড সুবিধা)',
  },
  {
    id: 'office-large',
    label: 'বড় কর্পোরেট অফিস (২৫+ সিট)',
    sublabel: '১৬ ফিট ভ্যান · ৮+ টেকনিক্যাল টিম',
    basePrice: 32000,
    vehicle: '১৬ ফিট বড় কাভার্ড ভ্যান (মাল্টি-ট্রিপ)',
    crew: 'প্রজেক্ট সুপারভাইজার + ৮+ টেকনিক্যাল টিম',
    duration: '১–২ দিন (উইকেন্ড)',
  },
];

export function calculateShiftingEstimate(state: EstimatorState): EstimateResult {
  const sizeConfig =
    PROPERTY_SIZE_OPTIONS.find((item) => item.id === state.propertySize) ?? PROPERTY_SIZE_OPTIONS[1];
  const lineItems: EstimateLineItem[] = [];

  if (state.serviceCategory === 'ac-cleaning') {
    const acUnits = Math.max(state.addons.acCount, 0);
    if (acUnits > 0) {
      lineItems.push({
        label: `এসি সার্ভিসিং / খোলা ও লাগানো (${toBanglaDigits(acUnits)}টি)`,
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
        label: `বাসা/অফিস ডিপ ক্লিনিং (${sizeConfig.label})`,
        amount: cleanCost,
      });
    }
    const baseTotal = lineItems.reduce((sum, i) => sum + i.amount, 0);
    return {
      minTotal: Math.round((baseTotal * 0.92) / 100) * 100,
      maxTotal: Math.round((baseTotal * 1.12) / 100) * 100,
      baseTotal,
      recommendedVehicle: 'টেকনিশিয়ান ও ক্লিনিং টিম ভ্যান',
      recommendedCrew: 'এক্সপার্ট এসি টেকনিশিয়ান ও ক্লিনিং ক্রু',
      estimatedTime: '২–৫ ঘণ্টা',
      lineItems,
    };
  }

  // Vehicle + Core Crew Base
  const transportDiscountFactor = state.serviceCategory === 'transport' ? 0.72 : 1;
  const coreBase = Math.round((sizeConfig.basePrice * transportDiscountFactor) / 100) * 100;
  lineItems.push({
    label: `${SERVICE_CATEGORY_LABELS[state.serviceCategory]} ও গাড়ি (${sizeConfig.label})`,
    amount: coreBase,
  });

  // Inter-district surcharge
  if (state.routeScope === 'interdistrict') {
    const interdistrictFee =
      state.propertySize === 'studio' ? 5500 : state.propertySize === '2bhk' ? 8500 : 12000;
    lineItems.push({
      label: 'আন্তঃজেলা (ঢাকার বাইরে) দূরপাল্লা রুট চার্জ',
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
      label: 'লিফটবিহীন সিঁড়ি লেবার সাপোর্ট',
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
      label: 'মাল্টি-লেয়ার প্যাকিং (বাবল র‍্যাপ, স্ট্রেচ ফিল্ম ও কার্টন)',
      amount: packingFee,
    });
  }

  if (state.addons.furnitureSetup) {
    const setupFee = state.propertySize === 'studio' ? 600 : 1400;
    lineItems.push({
      label: 'ফার্নিচার খোলা ও নতুন বাসায় ফিটিং',
      amount: setupFee,
    });
  }

  if (state.addons.acCount > 0) {
    lineItems.push({
      label: `এসি আনইন্সটল ও রি-ইন্সটল (${toBanglaDigits(state.addons.acCount)}টি)`,
      amount: state.addons.acCount * 2200,
    });
  }

  if (state.addons.deepCleaning) {
    const cleanFee = state.propertySize === 'studio' ? 2200 : state.propertySize === '2bhk' ? 3500 : 4800;
    lineItems.push({
      label: 'মুভ-ইন / মুভ-আউট ডিপ ক্লিনিং সার্ভিস',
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
    recommendedVehicle: sizeConfig.vehicle,
    recommendedCrew: sizeConfig.crew,
    estimatedTime: state.routeScope === 'interdistrict' ? '১–২ দিন (দূরত্ব অনুযায়ী)' : sizeConfig.duration,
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
}): string {
  const target = params.phoneTarget ?? BRAND_INFO.primaryWhatsapp;
  const sizeObj =
    PROPERTY_SIZE_OPTIONS.find((item) => item.id === params.state.propertySize) ?? PROPERTY_SIZE_OPTIONS[1];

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
    `সেবা: ${SERVICE_CATEGORY_LABELS[params.state.serviceCategory]} (${sizeObj.label})`,
    `রুট: ${params.state.pickupArea} → ${params.state.dropArea} (${params.state.routeScope === 'dhaka' ? 'ঢাকার ভেতরে' : 'আন্তঃজেলা'})`,
    `ফ্লোর: পিকআপ ${toBanglaDigits(params.state.pickupFloor)} তলা (${params.state.hasPickupLift ? 'লিফট আছে' : 'লিফট নেই'}), ড্রপ ${toBanglaDigits(params.state.dropFloor)} তলা (${params.state.hasDropLift ? 'লিফট আছে' : 'লিফট নেই'})`,
    addonsList.length > 0 ? `অতিরিক্ত সেবা: ${addonsList.join(', ')}` : null,
    `আনুমানিক হিসাব: ${formatBDT(params.estimate.minTotal)} – ${formatBDT(params.estimate.maxTotal)}`,
    params.notes?.trim() ? `অতিরিক্ত তথ্য: ${params.notes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${target}?text=${encodeURIComponent(lines.join('\n'))}`;
}
