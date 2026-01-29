import { CiSearch } from "react-icons/ci";
import { GoShieldCheck } from "react-icons/go";
import { LuHandshake } from "react-icons/lu";
import { FaArrowRotateLeft, FaArrowTrendUp, FaFacebookF, FaFaceLaugh, FaInstagram, FaLocationDot, FaTwitter, FaYoutube } from "react-icons/fa6";
import { FaBolt, FaCamera, FaCog, FaCogs, FaMapMarkerAlt, FaTags, FaUserCog, FaUserTie } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";
import { FaCarSide } from "react-icons/fa";
import { FaChair } from "react-icons/fa6";
import { FaTools } from "react-icons/fa";
import { FaHome, FaStore } from "react-icons/fa";
import { GiCarDoor, GiCarSeat, GiCarWheel, GiReceiveMoney } from "react-icons/gi";
import { MdEmail, MdOutlineWorkOutline, MdPhone } from "react-icons/md";
import { CarDetail, FilterSection } from "./interface";
import { ReactNode } from "react";
import { IoCarSportOutline, IoDocumentTextOutline, IoFlameOutline, IoPersonOutline, IoSettingsOutline, IoShieldCheckmarkOutline, IoShieldHalfOutline, IoSpeedometerOutline } from "react-icons/io5";
import { LiaCertificateSolid } from "react-icons/lia";
import { PiCertificateFill } from "react-icons/pi";

//How it works
export const forBuyers = [
  {
    icon: <CiSearch size={22} />,
    color: "#105F7A",
    title: "Browse & Filter",
    subtitle:
      "Search through certified cars with detailed filters for brand, price, fuel type, and more",
  },
  {
    icon: <GoShieldCheck size={22} />,
    color: "#105F7A",
    title: "Inspected & Certified",
    subtitle:
      "Every car comes with a 300-point inspection report and warranty options",
  },
  {
    icon: <LuHandshake size={22} />,
    color: "#105F7A",
    title: "Test Drive & Reserve",
    subtitle:
      "Book a home test drive or reserve your car for ₹5,000 with 7-day return option",
  },
  {
    icon: <FaArrowTrendUp size={22} />,
    color: "#105F7A",
    title: "Easy Financing & Delivery",
    subtitle:
      "Get pre-approved loans with low EMI and doorstep delivery with RC transfer",
  },
];


export const forSellers = [
  {
    icon: <FaCamera size={22} />,
    color: "#FF6333",
    title: "Upload & Valuation",
    subtitle:
      "Upload photos and get instant AI-powered valuation based on market trends",
  },
  {
    icon: <GoShieldCheck size={22} />,
    color: "#FF6333",
    title: "Free Inspection",
    subtitle:
      "Book free home inspection or drop at our hub for professional 300-point check",
  },
  {
    icon: <FaRupeeSign size={22} />,
    color: "#FF6333",
    title: "Instant Offers",
    subtitle:
      "Get instant offers from OnlyCars or list at your price for maximum reach",
  },
  {
    icon: <LuHandshake size={22} />,
    color: "#FF6333",
    title: "Fast Payment",
    subtitle:
      "Complete sale in 24 hours with immediate bank transfer and paperwork support",
  },
];


// Featured Cars on landing page
export const featuredTabs = [
  { key: "latest", label: "All Cars" },
  { key: "under5Lakh", label: "Under ₹5L" },
  { key: "suvs", label: "SUVs" },
  { key: "sedans", label: "Sedans" },
  { key: "hatchbacks", label: "Hatchbacks" },
  { key: "luxury", label: "Luxury" },
];


export const carData = [
  {
    image: "/assets/car.jpeg",
    title: "Maruti Suzuki Swift VXI",
    ownerType: "1st Owner",
    year: "2020",
    kms: "25,000",
    fuel: "Petrol",
    location: "Mumbai, Maharashtra",
    price: "₹5.45L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Hyundai Creta SX Diesel",
    ownerType: "1st Owner",
    year: "2021",
    kms: "29,850",
    fuel: "Diesel",
    location: "Bangalore, Karnataka",
    price: "₹12.80L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Honda City VX CVT",
    ownerType: "2nd Owner",
    year: "2019",
    kms: "46,500",
    fuel: "Petrol",
    location: "Delhi, NCR",
    price: "₹9.20L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Toyota Fortuner 4X2 AT",
    ownerType: "2nd Owner",
    year: "2018",
    kms: "62,000",
    fuel: "Diesel",
    location: "Pune, Maharashtra",
    price: "₹28.5L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Kia Seltos GTX Plus",
    ownerType: "1st Owner",
    year: "2022",
    kms: "18,000",
    fuel: "Petrol",
    location: "Hyderabad, Telangana",
    price: "₹17.25L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Mahindra Thar LX Diesel",
    ownerType: "1st Owner",
    year: "2022",
    kms: "12,500",
    fuel: "Diesel",
    location: "Jaipur, Rajasthan",
    price: "₹15.40L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Tata Harrier XZA Plus",
    ownerType: "2nd Owner",
    year: "2020",
    kms: "39,200",
    fuel: "Diesel",
    location: "Chennai, Tamil Nadu",
    price: "₹18.60L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/car.jpeg",
    title: "Volkswagen Polo GT TSI",
    ownerType: "1st Owner",
    year: "2021",
    kms: "17,300",
    fuel: "Petrol",
    location: "Kolkata, West Bengal",
    price: "₹9.90L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
];

//Feedback on landing page
export const feedBackData= [
  {
    "name": "Aarav Mehta",
    "pic": "/assets/person.jpeg",
    "feedback": "Amazing service and very professional team. The process was smooth and transparent.",
    "city": "Mumbai",
    "rating": 5
  },
  {
    "name": "Riya Sharma",
    "pic": "/assets/person.jpeg",
    "feedback": "Really happy with the work quality and fast delivery. Definitely recommended!",
    "city": "Delhi",
    "rating": 4.5
  },
  {
    "name": "Kabir Singh",
    "pic": "/assets/person.jpeg",
    "feedback": "The experience could have been slightly better, but I appreciate their efforts.",
    "city": "Bangalore",
    "rating": 4
  },
  {
    "name": "Saanvi Khanna",
    "pic": "/assets/person.jpeg",
    "feedback": "Great expertise! They handled everything professionally and on time.",
    "city": "Hyderabad",
    "rating": 4.8
  },
  {
    "name": "Aditya Patel",
    "pic": "/assets/person.jpeg",
    "feedback": "Very responsive and supportive team. I am fully satisfied with the service.",
    "city": "Ahmedabad",
    "rating": 5
  },
  {
    "name": "Ishita Verma",
    "pic": "/assets/person.jpeg",
    "feedback": "Good experience overall! Would love to work with them again.",
    "city": "Pune",
    "rating": 4.3
  },
  {
    "name": "Rohan Kapoor",
    "pic": "/assets/person.jpeg",
    "feedback": "Affordable pricing and great quality. They exceeded expectations.",
    "city": "Chennai",
    "rating": 4.7
  },
  {
    "name": "Meera Joshi",
    "pic": "/assets/person.jpeg",
    "feedback": "Good experience but delivery could have been faster. Still satisfied.",
    "city": "Kolkata",
    "rating": 4.2
  }
]

//Sell your car page
export const progressBarData= [
  {
    "key": 1,
    "label": "Car Details"
  },
  {
    "key": 2,
    "label": "Photos"
  },
  {
    "key": 3,
    "label": "Condition"
  },
  {
    "key": 4,
    "label": "Documents"
  },
  {
    "key": 5,
    "label": "Pricing"
  }
]

export const tipsData= [
  "Front, rear, and both sides",
  "Interior dashboard and seats",
  "Odometer reading",
  "Engine bay and tyres"
]




export const exteriorSection = {
  icon: <FaCarSide size={25} className="text-[#1E40AF] " />,
  title: "Exterior",
  photoText: "Add Photos of Scratches/Dents",
  fields: [
    {name:"paintCondition",
      label: "Paint Condition",
      options: [
        { label: "None", value: "none" },
        { label: "Minor", value: "minor" },
        { label: "Major", value: "major" },
      ],
    },
    {name: "tyreTread",
      label: "Tyre Tread",
      options: [
        { label: "> 70%", value: "70plus" },
        { label: "50-70%", value: "50-70" },
        { label: "< 50%", value: "50minus" },
      ],
    },
  ],
};

export const interiorSection = {
  icon: <FaChair size={25} className="text-[#1E40AF]" />,
  title: "Interior",
  photoText: "Add Photos of Damage",
  fields: [
    {name: "seatCondition",
      label: "Seat Condition",
      options: [
        { label: "Clean", value: "clean" },
        { label: "Stains", value: "stains" },
        { label: "Tears", value: "tears" },
      ],
    },
    {name:"airConditioning",
      label: "Air Conditioning",
      options: [
        { label: "Working", value: "working" },
        { label: "Not Working", value: "not-working" },
      ],
    },
  ],
};

export const mechanicalSection = {
  icon: <FaTools size={25} className="text-[#1E40AF]" />,
  title: "Mechanical",
  fields: [
    {name:"engineStatus",
      label: "Engine Status",
      options: [
        { label: "Normal", value: "normal",  },
        { label: "Check Engine On", value: "check-engine",  variant: "warning" },
      ],
    },
    {name:"serviceHistory",
      label: "Service History",
      options: [
        { label: "Available", value: "available" },
        { label: "Not Available", value: "not-available" },
      ],
    },
  ],
};



export const inspectionModes = [
  {
    id: "home",
    title: "Book a free home inspection",
    subtitle: "Our expert will visit you at your preferred time and location.",
    icon: <FaHome className="text-[#0051AD]" size={24} />,
  },
  {
    id: "hub",
    title: "Drop off at our hub",
    subtitle: "Visit our nearest center for a quick 45-minute inspection.",
    icon: <FaStore className="text-[#0051AD]" size={24} />,
  },
];

export const inspectionPoints = [
  { icon: <FaUserCog size={20} className="text-[#0051AD]" />, label: "Engine" },
  { icon: <FaCogs size={20} className="text-[#0051AD]" />, label: "Transmission" },
  { icon: <FaCarSide size={20} className="text-[#0051AD]" />, label: "Exterior Body" },
  { icon: <GiCarSeat size={20} className="text-[#0051AD]" />, label: "Interior" },
  { icon: <GiCarWheel size={20} className="text-[#0051AD]" />, label: "Tires & Brakes" },
  { icon: <FaBolt size={20} className="text-[#0051AD]" />, label: "Electronics" },
];

//Used Cars data
export const carCardData= [
  {
    "id": "1",
    "certified": true,
    "owner": "1st Owner",
    "rating": 4.8,
    "title": "Hyundai Creta SX 2020",
    "price": "14.50L",
    "emi": "24,500/mo",
    "kms": "28k km",
    "fuel": "Diesel",
    "transmission": "Manual",
    "year": 2020,
    "location": "Mumbai, Maharashtra",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "2",
    "certified": true,
    "owner": "2nd Owner",
    "rating": 4.6,
    "title": "Kia Seltos HTX 2021",
    "price": "13.25L",
    "emi": "22,000/mo",
    "kms": "19k km",
    "fuel": "Petrol",
    "transmission": "Automatic",
    "year": 2021,
    "location": "Bengaluru, Karnataka",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "3",
    "certified": false,
    "owner": "1st Owner",
    "rating": 4.5,
    "title": "Maruti Brezza ZDi 2019",
    "price": "9.80L",
    "emi": "18,200/mo",
    "kms": "34k km",
    "fuel": "Diesel",
    "transmission": "Manual",
    "year": 2019,
    "location": "Pune, Maharashtra",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "4",
    "certified": true,
    "owner": "1st Owner",
    "rating": 4.9,
    "title": "Toyota Fortuner 4x4 2018",
    "price": "32.50L",
    "emi": "52,000/mo",
    "kms": "45k km",
    "fuel": "Diesel",
    "transmission": "Automatic",
    "year": 2018,
    "location": "Delhi, NCR",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "5",
    "certified": false,
    "owner": "2nd Owner",
    "rating": 4.3,
    "title": "Honda City VX 2020",
    "price": "11.25L",
    "emi": "20,800/mo",
    "kms": "22k km",
    "fuel": "Petrol",
    "transmission": "Manual",
    "year": 2020,
    "location": "Chennai, Tamil Nadu",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "6",
    "certified": true,
    "owner": "1st Owner",
    "rating": 4.7,
    "title": "Tata Harrier XZ 2021",
    "price": "17.40L",
    "emi": "27,900/mo",
    "kms": "15k km",
    "fuel": "Diesel",
    "transmission": "Automatic",
    "year": 2021,
    "location": "Hyderabad, Telangana",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "7",
    "certified": false,
    "owner": "3rd Owner",
    "rating": 4.2,
    "title": "Mahindra XUV500 W9 2017",
    "price": "12.10L",
    "emi": "19,000/mo",
    "kms": "59k km",
    "fuel": "Diesel",
    "transmission": "Manual",
    "year": 2017,
    "location": "Ahmedabad, Gujarat",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "8",
    "certified": true,
    "owner": "1st Owner",
    "rating": 4.9,
    "title": "BMW X1 sDrive20d 2019",
    "price": "29.90L",
    "emi": "48,500/mo",
    "kms": "38k km",
    "fuel": "Diesel",
    "transmission": "Automatic",
    "year": 2019,
    "location": "Kolkata, West Bengal",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id":"9",
    "certified": true,
    "owner": "2nd Owner",
    "rating": 4.4,
    "title": "Volkswagen Polo GT TSI 2020",
    "price": "8.90L",
    "emi": "15,600/mo",
    "kms": "17k km",
    "fuel": "Petrol",
    "transmission": "Automatic",
    "year": 2020,
    "location": "Surat, Gujarat",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "10",
    "certified": false,
    "owner": "1st Owner",
    "rating": 4.1,
    "title": "Renault Kiger RXZ Turbo 2022",
    "price": "8.50L",
    "emi": "14,800/mo",
    "kms": "12k km",
    "fuel": "Petrol",
    "transmission": "Manual",
    "year": 2022,
    "location": "Jaipur, Rajasthan",
    "image": "/assets/car.jpeg",
    "slug": "hyundai-creta-2022-delhi",
  }
]

// Footer data

export const menuLinks = [
  {
    label: "Buy Car",
    href: "/buyCars",
    icon: FaCarSide,
  },
  {
    label: "Sell Car",
    href: "/sellYourCar",
    icon: GiReceiveMoney,
  },
  {
    label: "How It Works",
    href: "/howItWorks",
    icon: MdOutlineWorkOutline,
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: ["Buy Cars", "Sell Car", "Inspection", "Finance", "About Us"],
  },
  {
    title: "Support",
    links: [
      "Help Center",
      "Contact Us",
      "FAQs",
      "Track Order",
      "Returns Policy",
    ],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms of Service",
      "Refund Policy",
      "Cookie Policy",
      "Disclaimer",
    ],
  },
];

export const socialIcons = [
  { icon: <FaFacebookF />, url: "#" },
  { icon: <FaTwitter />, url: "#" },
  { icon: <FaInstagram />, url: "#" },
  { icon: <FaYoutube />, url: "#" },
];

export const contactInfo = [
  {
    icon: MdPhone,
    text: "1800-XXX-XXXX (Toll Free)",
  },
  {
    icon: MdEmail,
    text: "support@onlycars.com",
  },
  {
    icon: FaLocationDot,
    text: "15+ Cities across India",
  },
];

//Banner
export const quickFilters = ["SUVs", "Under ₹5L", "Automatic"];

//Category Grid on Landing page
export type TabName =
  | "VIEW ALL"
  | "BY CITY"
  | "BY BRAND"
  | "BY PRICE"
  | "BY BODY";

export const tabs: { name: TabName; icon?: React.ReactNode }[] = [
  { name: "VIEW ALL" },
  { name: "BY CITY", icon: <FaMapMarkerAlt /> },
  { name: "BY BRAND", icon: <FaTags /> },
  { name: "BY PRICE", icon: <FaCarSide /> },
  { name: "BY BODY", icon: <GiCarDoor /> },
];



export const VIEW_ALL = [
  "UNDER 1 LAKH",
  "₹1 TO ₹2 LAKHS",
  "₹3 TO ₹4 LAKHS",
  "₹4 TO ₹5 LAKHS",
  "₹6 TO ₹8 LAKHS",
  "₹8 TO ₹12 LAKHS",
  "₹12 TO ₹20 LAKHS",
  "20 LAKHS AND ABOVE",
];

export const BY_PRICE = [
  "UNDER 1 LAKH",
  "₹1 TO ₹2 LAKHS",
  "₹3 TO ₹4 LAKHS",
  "₹4 TO ₹5 LAKHS",
  "₹6 TO ₹8 LAKHS",
  "₹8 TO ₹12 LAKHS",
  "₹12 TO ₹20 LAKHS",
  "20 LAKHS AND ABOVE",
];

export const BY_BODY = [
  "Hatchback",
  "Sedan",
  "SUV",
  "MUV",
  "Luxury",
  "Convertible",
  "Coupe",
  "Pickup",
];

//Stats on landing page

export const statsData = [
  {
    icon: <IoCarSportOutline  size={32} className="text-orange-500" />,
    count: "1724",
    label: "Projects Completed",
  },
  {
    icon: <FaFaceLaugh size={32} className="text-orange-500" />,
    count: "3685",
    label: "Satisfied Customers",
  },
  {
    icon: <FaUserTie size={32} className="text-orange-500" />,
    count: "295+",
    label: "Experts Reviews",
  },
  {
    icon: <PiCertificateFill  size={32} className="text-orange-500" />,
    count: "7",
    label: "Certification Hold",
  },
];

//Buy cars page
export   const sortItems = [
  { key: "recommended", label: "Recommended" },
  { key: "latest", label: "Latest Listings" },
  { key: "price_low_high", label: "Price: Low to High" },
  { key: "price_high_low", label: "Price: High to Low" },
  { key: "year_new_old", label: "Year: New to Old" },
  { key: "mileage_low_high", label: "Mileage: Low to High" },
];

export const filterData: FilterSection[] = [
  // {
  //   key: "brand",
  //   title: "Brand",
  //   options: ["Maruti Suzuki", "Hyundai", "Honda", "Tata", "Mahindra"],
  // },
  {
    key: "fuelType",
    title: "Fuel Type",
    options: ["Petrol", "Diesel", "CNG", "Electric"],
  },
  {
    key: "transmission",
    title: "Transmission",
    options: ["Manual", "Automatic"],
  },
  {
    key: "owner",
    title: "Owner",
    options: ["1st Owner", "2nd Owner", "3+ Owners"],
  },
];



//Single car

export const specIcons: Record<string, ReactNode> = {
  owner: <IoPersonOutline />,
  kms: <IoSpeedometerOutline />,
  fuel: <IoFlameOutline />,
  registration: <IoDocumentTextOutline />,
  insurance: <IoShieldCheckmarkOutline />,
  gear: <IoSettingsOutline />,
};

export const sectionIcons: Record<string, ReactNode> = {
  Engine: <FaCog />,
  Tires: <IoSpeedometerOutline />,
  Transmission: <IoSettingsOutline />,
  Exterior: <FaCarSide />,
};

export const carDetailData:CarDetail = {
  id: "swift-2021-vxi",
  slug: "hyundai-creta-2022-delhi",


  title: "2021 Maruti Suzuki Swift VXI",
  location: "Bengaluru, Karnataka",

  price: {
    amount: 650000,
    display: "₹ 6.50 Lakh",
    negotiable: true,
    emiStartsAt: "₹12,500/month",
    reserveAmount: 5000,
  },

  actions: {
    reserve: true,
    bookTestDrive: true,
  },

  highlights: [
    "6 Months Warranty",
    "7-Day Return",
    "Assured Buyback",
  ],

  gallery: {
 
      media: [
        {
          type: "image",
          src: "/assets/car.jpeg",
        },
        {
          type: "image",
          src: "/assets/car.jpeg",
        },
        {
          type: "image",
          src: "/assets/banner.jpg",
        },
        {
          type: "image",
          src: "/assets/car.jpeg",
        },
        {
          type: "image",
          src: "/assets/banner.jpg",
        },
        {
          type: "image",
          src: "/assets/banner.jpg",
        },
        {
          type: "image",
          src: "/assets/car.jpeg",
        },
        {
          type: "image",
          src: "/assets/banner.jpg",
        },
        {
          type: "video",
          src: "/assets/video1.mp4",
          poster: "/assets/banner.jpg",
        },
        {
          type: "video",
          src: "/assets/video2.mp4",
          poster: "/assets/banner.jpg",
        },
        {
          type: "video",
          src: "/assets/video1.mp4",
          poster: "/assets/car.jpeg",
        },
        {
          type: "video",
          src: "/assets/video2.mp4",
          poster: "/assets/car.jpeg",
        },
        {
          type: "video",
          src: "/assets/video1.mp4",
          poster: "/assets/banner.jpg",
        },
        {
          type: "video",
          src: "/assets/video2.mp4",
          poster: "/assets/car.jpeg",
        },
        {
          type: "video",
          src: "/assets/video1.mp4",
          poster: "/assets/banner.jpg",
        },
        {
          type: "video",
          src: "/assets/video2.mp4",
          poster: "/assets/car.jpeg",
        },
        {
          type: "360",
          src: "/assets/video2.mp4",
          poster: "/assets/banner.jpg",
        },
      ],
    },

  overview: {
    description:
      "This 2021 Maruti Suzuki Swift VXI is a well-maintained, single-owner vehicle perfect for city driving and weekend getaways. It boasts excellent fuel efficiency, a peppy engine, and a surprisingly spacious interior. All services have been completed at authorized centers, and the car comes with a comprehensive inspection report for your peace of mind.",
  },

  specs: [
    {
      label: "1st Owner",
      value: "Carefully driven",
      icon: "owner",
    },
    {
      
      label: "24,150 kms",
      icon: "kms",
      value: "Genuine mileage",
    },
    {
      
      label: "Petrol",
      value: "23.2 kmpl",
      icon: "fuel",
    },
    {
      
      value: "KA-05 Registration",
      label: "Reg. Year 2021",
      icon: "registration",
    },
    {
      label: " Comprehensive Insurance",
      value: "Valid until Aug 2025",
      icon: "insurance",
    },
    {
      value: "Transmission",
      label: "Manual",
      icon: "gear",
    },
  ],

  inspectionReport: {
    score: 8.5,
    grade: "Excellent",
    summary:
      "Inspected on 150+ checkpoints by our certified technicians.",

    certifiedBy: "OnlyCars Certified",

    sections: [
      {
        title: "Engine",
        status: "No issues found",
        statusType: "good",
      },
      {
        title: "Tires",
        status: "80% tread left",
        statusType: "good",
      },
      {
        title: "Transmission",
        status: "Smooth shifting",
        statusType: "good",
      },
      {
        title: "Exterior",
        status: "Minor scratches",
        statusType: "warning",
      },
    ],

    downloadableReport: true,
  },
};

export const highlightsConfig = [
  { icon: IoShieldHalfOutline },
  { icon: FaArrowRotateLeft },
  { icon: LiaCertificateSolid },
];

