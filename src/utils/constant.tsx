import { CiSearch } from "react-icons/ci";
import { GoShieldCheck, GoStop } from "react-icons/go";
import { LuHandshake, LuShieldCheck } from "react-icons/lu";
import { FaArrowRotateLeft, FaArrowTrendUp, FaBullhorn, FaBusinessTime, FaEye, FaFacebookF, FaFaceLaugh, FaHandPointRight, FaHeart, FaInstagram, FaLocationDot, FaPercent, FaRoad, FaTruck, FaTwitter, FaYoutube } from "react-icons/fa6";
import { FaBolt, FaCamera, FaCog, FaCogs, FaMapMarkerAlt, FaMoneyCheckAlt, FaTags, FaUserCog, FaUserTie } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";
import { FaCarSide } from "react-icons/fa";
import { FaChair } from "react-icons/fa6";
import { FaTools } from "react-icons/fa";
import { FaHome, FaStore } from "react-icons/fa";
import { GiAutoRepair, GiCarDoor, GiCarSeat, GiCarWheel, GiReceiveMoney } from "react-icons/gi";
import { MdEmail, MdOutlineAccessTimeFilled, MdOutlineEventAvailable, MdOutlineWorkOutline, MdPhone, MdSell } from "react-icons/md";
import { BuyingTool, CarDetail, Category, FilterSection, InspectionPlan, NewsItem, YoutubeReview } from "./interface";
import { ReactNode } from "react";
import { IoCarSportOutline, IoCashOutline, IoDocumentTextOutline, IoFlameOutline, IoFlash, IoPersonOutline, IoPersonSharp, IoSettingsOutline, IoShieldCheckmarkOutline, IoShieldCheckmarkSharp, IoShieldHalfOutline, IoSpeedometerOutline } from "react-icons/io5";
import { LiaCertificateSolid } from "react-icons/lia";
import { PiCertificateFill } from "react-icons/pi";
import { FiClock,  FiMail, FiMapPin, FiPhone,  FiTrendingUp } from "react-icons/fi";
import { BiInfinite } from "react-icons/bi";
import { HiOutlineUserGroup, HiUserGroup } from "react-icons/hi2";
import { CgNotes } from "react-icons/cg";
import { SiTicktick } from "react-icons/si";
import { TbCertificate, TbReportSearch } from "react-icons/tb";
import { IoIosFlash } from "react-icons/io";
import { RiNumber1, RiNumber2, RiNumber3 } from "react-icons/ri";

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
    owner: "1st Owner",
    year: "2020",
    kms: "25,000",
    fuel: "Petrol",
    location: "Mumbai, Maharashtra",
    price: "₹5.45L",
    certified: true,
    slug: "hyundai-creta-2022-delhi",
  },
  {
    image: "/assets/banner.jpg",
    title: "Hyundai Creta SX Diesel",
    owner: "1st Owner",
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
    owner: "2nd Owner",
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
    owner: "2nd Owner",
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
    owner: "1st Owner",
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
    owner: "1st Owner",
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
    owner: "2nd Owner",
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
    owner: "1st Owner",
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
    id: "branch",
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
    "wishlisted":true,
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
    "wishlisted":true,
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
    "image": "/assets/banner.jpg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "3",
    "certified": false,
    "wishlisted":true,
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
    "wishlisted":true,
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
    "image": "/assets/banner.jpg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "5",
    "certified": false,
    "wishlisted":true,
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
    "wishlisted":true,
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
    "image": "/assets/banner.jpg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id": "7",
    "certified": false,
    "wishlisted":true,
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
    "wishlisted":true,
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
    "image": "/assets/banner.jpg",
    "slug": "hyundai-creta-2022-delhi",
  },
  {
    "id":"9",
    "certified": true,
    "wishlisted":true,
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
    "wishlisted":true,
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
    "image": "/assets/banner.jpg",
    "slug": "hyundai-creta-2022-delhi",
  }
]

//Footer data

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
  {
    label: "Finance",
    href: "/finance",
    icon: MdOutlineWorkOutline,
  },
  {
    label: "Inspection",
    href: "/inspection",
    icon: MdOutlineWorkOutline,
  },
  // {
  //   label: "Dealer Advertising",
  //   href: "/dealer-advertising",
  //   icon: MdOutlineWorkOutline,
  // },
  {
    label: "News & Reviews",
    href: "/news",
    icon: MdOutlineWorkOutline,
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { label: "Buy Cars", href: "/buyCars" },
      { label: "Sell Car", href: "/sellYourCar" },
      { label: "Inspection", href: "/inspection" },
      { label: "Finance", href: "/finance" },
      { label: "About Us", href: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "How It Works", href: "/howItWorks" },
      { label: "Returns Policy", href: "/returns-policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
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
export const carFilters = {
  make: [
    "Toyota",
    "Honda",
    "Hyundai",
    "Maruti Suzuki",
    "Tata",
    "Mahindra",
    "BMW",
    "Mercedes-Benz",
    "Audi",
    "Kia",
  ],

  model: {
    Toyota: ["Fortuner", "Innova Crysta", "Corolla", "Camry"],
    Honda: ["City", "Amaze", "Civic", "WR-V"],
    Hyundai: ["Creta", "Verna", "i20", "Venue"],
    "Maruti Suzuki": ["Swift", "Baleno", "Brezza", "Dzire"],
    Tata: ["Nexon", "Harrier", "Punch", "Safari"],
    Mahindra: ["Thar", "Scorpio", "XUV700", "Bolero"],
    BMW: ["X1", "X3", "X5", "3 Series"],
    "Mercedes-Benz": ["C-Class", "E-Class", "GLA", "GLE"],
    Audi: ["A4", "A6", "Q3", "Q5"],
    Kia: ["Seltos", "Sonet", "Carens"],
  },

  bodyType: [
    "SUV",
    "Sedan",
    "Hatchback",
    "Coupe",
    "Convertible",
    "Pickup",
    "Minivan",
    "Wagon",
  ],

  priceRange: {
    min: [100000, 200000, 500000, 1000000, 2000000],
    max: [500000, 1000000, 2000000, 5000000, 10000000],
  },

  radius: [
    { label: "10 km", value: 10 },
    { label: "25 km", value: 25 },
    { label: "50 km", value: 50 },
    { label: "100 km", value: 100 },
    { label: "200 km", value: 200 },
  ],
};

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

//Dealers page
export const features = [
  {
    icon: FiTrendingUp,
    title: "Unmatched Pricing",
    description: "Take advantage of our unbeatable rates!",
  },
  {
    icon: BiInfinite,
    title: "Unlimited Listings",
    description:
      "Pay fixed price for unlimited listings and clicks — no hidden charges.",
  },
  {
    icon: MdOutlineEventAvailable,
    title: "Flexible Contracts",
    description:
      "Enjoy month-to-month plans, giving you total control over your advertising.",
  },
  {
    icon: HiOutlineUserGroup,
    title: "Proven Success",
    description:
      "Join over 400 active dealers already driving sales with us.",
  },
];

export const dealerFeedBackData= [
  {
    "name": "AutoPrestige Sydney",
    "pic": "/assets/dealers.png",
    "feedback": "OnlyCars has transformed our dealership. We've seen a 40% increase in qualified leads since joining the platform. The unlimited listings feature is a game-changer!",
    "rating": 5
  },
  {
    "name": "Melbourne Motors",
    "pic": "/assets/dealers.png",
    "feedback": "The month-to-month flexibility is exactly what we needed. No long-term contracts, just results. Our online presence has never been stronger.",
    "rating": 4.5
  },
  {
    "name": "Brisbane  Autos",
    "pic": "/assets/dealers.png",
    "feedback": "We've sold over 200 vehicles through OnlyCars in the past year. The platform's reach to serious buyers is unmatched in the Australian market.",
    "rating": 4
  },
  {
    "name": " Elite Cars",
    "pic": "/assets/dealers.png",
    "feedback": "Outstanding support team and an intuitive platform. Listing vehicles takes minutes, and the analytics dashboard helps us track performance effortlessly.",
    "rating": 4.8
  },
  {
    "name": "Elite Cars",
    "pic": "/assets/dealers.png",
    "feedback": "Outstanding support team and an intuitive platform. Listing vehicles takes minutes, and the analytics dashboard helps us track performance effortlessly.",
    "rating": 4.8
  },
 
]

export const dealerWorking = [
  {
    icon: <CgNotes size={22} />,
    color: "#105F7A",
    title: "Register",
    subtitle:
      "Submit your details and our team will set up your dealer account within 24 hours.",
  },
  {
    icon: <FaBullhorn size={22} />,
    color: "#105F7A",
    title: "List Your Vehicles",
    subtitle:
      "Upload unlimited vehicles with photos, specs, and pricing — all included in your plan.",
  },
  {
    icon: <SiTicktick size={22} />,
    color: "#105F7A",
    title: "Start Selling",
    subtitle:
      "Connect with thousands of qualified buyers and watch your sales grow.",
  },

];

export const contactDetails= [
  {
    "state": "New South Wales",
    "name": "James Mitchell",
    "pic": "/assets/person.jpeg",
    "designation": "Sales Manager - NSW & ACT",
    "phone": "+61 2 9876 5432",
    "email": "james.m@onlycars.com"
  },
  {
    "state": "Victoria",
    "name": "Emily Carter",
    "pic": "/assets/person.jpeg",
    "designation": "Sales Manager - VIC",
    "phone": "+61 3 9123 4567",
    "email": "emily.c@onlycars.com"
  },
  {
    "state": "Queensland",
    "name": "Daniel Roberts",
    "pic": "/assets/person.jpeg",
    "designation": "Sales Manager - QLD",
    "phone": "+61 7 8765 4321",
    "email": "daniel.r@onlycars.com"
  },
  {
    "state": "Western Australia",
    "name": "Olivia Turner",
    "pic": "/assets/person.jpeg",
    "designation": "Sales Manager - WA",
    "phone": "+61 8 9456 1234",
    "email": "olivia.t@onlycars.com"
  },
  {
    "state": "South Australia",
    "name": "Liam Anderson",
    "pic": "/assets/person.jpeg",
    "designation": "Sales Manager - SA",
    "phone": "+61 8 8234 5678",
    "email": "liam.a@onlycars.com"
  },
  {
    "state": "Tasmania",
    "name": "Sophia Bennett",
    "pic": "/assets/person.jpeg",
    "designation": "Sales Manager - TAS",
    "phone": "+61 3 6789 1234",
    "email": "sophia.b@onlycars.com"
  }
]

export const dealerFaqs = [
  {
    question: "How much does it cost to advertise on OnlyCars?",
    answer:
      "Advertising costs depend on the package you choose. We offer flexible pricing plans suitable for small dealers to large dealerships."
  },
  {
    question: "Are there any long-term contracts?",
    answer:
      "No. OnlyCars offers flexible plans without locking you into long-term commitments."
  },
  {
    question: "How many vehicles can I list?",
    answer:
      "The number of listings depends on your selected plan. Some plans allow unlimited listings."
  },
  {
    question: "How quickly can I get started?",
    answer:
      "You can start listing vehicles immediately after account setup and verification."
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "Our support team provides onboarding assistance, listing optimization, and technical help."
  },
  {
    question: "Can I track the performance of my listings?",
    answer:
      "Yes. Our dashboard provides analytics including views, clicks, and engagement metrics."
  }
];

export const dealerStatsData = [
  {
    icon: <FaCarSide size={32} className="text-orange-500" />,
    count: "322,062",
    label: "Cars Published",
  },
  {
    icon: <MdSell  size={32} className="text-orange-500" />,
    count: "304,496",
    label: "Cars Listed Sold",
  },
  {
    icon: <IoCashOutline size={32} className="text-orange-500" />,
    count: "$7.6B",
    label: "Cars Listed Sold Amount",
  },
  {
    icon: <HiUserGroup size={32} className="text-orange-500" />,
    count: "509",
    label: "Active Dealers",
  },
];

//News Page

export const categories: Category[] = [
  { key: "All", label: "All" },
  { key: "Reviews", label: "Reviews" },
  { key: "Industry", label: "Industry News" },
  { key: "tips", label: "Tips" },
];

export const newsData: NewsItem[] = [
  {
    id: 1,
    slug: "ev-brands-in-australia",
    title: "The All-New 2025 Porsche 911 Hybrid",
    category: "Reviews",
    image: "/assets/car.jpeg",
    description:
      "Porsche has unveiled the first-ever hybrid 911 combining electrification with the iconic flat-six.",
    date: "March 10, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
  {
    id: 4,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
  {
    id: 5,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
  {
    id: 6,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
  {
    id: 7,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
  {
    id: 8,
    slug: "ev-brands-in-australia",
    title: "Australia's Electric Vehicle Sales Surge 85%",
    category: "Industry",
    image: "/assets/car.jpeg",
    description:
      "EV adoption in Australia is accelerating faster than predicted.",
    date: "March 8, 2026",
    readTime: "4 min read",
  },
];

//Single News Data

export const newsDetail = {
  slug: "ev-brands-in-australia",
  title: "6 Emerging EV Brands to Watch in Australia",
  author: "Only Cars",
  date: "March 10, 2026",
  readTime: "6 min read",
  coverImage: "/assets/car.jpeg",

  content: `
    <p class="text-gray-600 leading-7 text-lg mb-6">
      Electric vehicles are rapidly reshaping the automotive industry in Australia.
      While Tesla once dominated the conversation, several new brands are entering
      the market and offering exciting alternatives for buyers.
    </p>

    <h2 class="text-2xl md:text-3xl font-bold mt-12 mb-4 text-[#21282C]">
      1. BYD: The King of Chinese EV Brands
    </h2>

    <img src="/assets/car.jpeg" class="rounded-xl my-6 w-full object-cover" />

    <p class="text-gray-600 leading-7 mb-4">
      BYD has quickly become one of the most recognised electric vehicle brands
      globally. Known for its strong battery technology and competitive pricing,
      the brand is rapidly expanding its footprint across Australia.
    </p>

    <p class="text-gray-600 leading-7 mb-6">
      The BYD Atto 3 has proven extremely popular among Australian buyers thanks
      to its practicality, impressive driving range, and modern interior design.
    </p>

    <h2 class="text-2xl md:text-3xl font-bold mt-12 mb-4 text-[#21282C]">
      2. MG: The Comeback Story
    </h2>

    <img src="/assets/banner.jpg" class="rounded-xl my-6 w-full object-cover" />

    <p class="text-gray-600 leading-7 mb-4">
      MG has reinvented itself in the electric era with vehicles like the MG4.
      The brand combines affordability with modern EV technology, making it one
      of the most accessible electric vehicles for everyday drivers.
    </p>

    <p class="text-gray-600 leading-7 mb-6">
      MG's aggressive pricing strategy has played a huge role in boosting EV
      adoption across Australia.
    </p>

    <h2 class="text-2xl md:text-3xl font-bold mt-12 mb-4 text-[#21282C]">
      3. Polestar: Premium Electric Performance
    </h2>

    <img src="/assets/car.jpeg" class="rounded-xl my-6 w-full object-cover" />

    <p class="text-gray-600 leading-7 mb-6">
      Polestar, backed by Volvo and Geely, focuses on performance-oriented
      electric vehicles with Scandinavian design. Models like the Polestar 2
      offer luxury-level technology and impressive driving dynamics.
    </p>

    <h2 class="text-2xl md:text-3xl font-bold mt-12 mb-4 text-[#21282C]">
      4. Hyundai: Innovation in Motion
    </h2>

    <img src="/assets/banner.jpg" class="rounded-xl my-6 w-full object-cover" />

    <p class="text-gray-600 leading-7 mb-6">
      Hyundai has positioned itself as a leader in electric mobility with
      vehicles like the Ioniq 5 and Ioniq 6. These models combine futuristic
      design with long-range battery technology.
    </p>

    <h2 class="text-2xl md:text-3xl font-bold mt-12 mb-4 text-[#21282C]">
      5. Kia: Practical Electric Mobility
    </h2>

    <img src="/assets/car.jpeg" class="rounded-xl my-6 w-full object-cover" />

    <p class="text-gray-600 leading-7 mb-6">
      Kia’s EV6 has gained global recognition for its bold styling and advanced
      EV platform. It provides excellent performance while still maintaining
      everyday practicality.
    </p>

    <h2 class="text-2xl md:text-3xl font-bold mt-12 mb-4 text-[#21282C]">
      6. Tesla: Still Leading the Charge
    </h2>

    <img src="/assets/banner.jpg" class="rounded-xl my-6 w-full object-cover" />

    <p class="text-gray-600 leading-7 mb-4">
      Despite increased competition, Tesla continues to dominate Australia's EV
      market with the Model 3 and Model Y. Its strong charging network and
      advanced software features still make it a compelling option.
    </p>

    <p class="text-gray-600 leading-7">
      As competition continues to grow, Australian buyers now have more EV
      choices than ever before.
    </p>
  `,
};

export const loveCarsData = [
  {
    icon: <FaHandPointRight size={22} />,
    color: "#105F7A",
    title: "Simpler",
    subtitle:
      "Searching for a car just got easier. No more sifting through pages and pages of cars. No more having to contact multiple sellers.",
  },
  {
    icon: <FaTruck  size={22} />,
    color: "#105F7A",
    title: "Faster",
    subtitle:
      "Find the exact car you want today! Only Cars does all the hard work for you, finding you the perfect car.",
  },
  {
    icon: <IoFlash size={22} />,
    color: "#105F7A",
    title: "Easier",
    subtitle:
      "Only Cars has access to cars as soon as they are for sale, saving you $thousands. Our system will help you find your perfect car!",
  },

];

//Youtube reviews

export const youtubeReviews: YoutubeReview[] = [
  {
    id: 1,
    title: "2025 Porsche 911 Hybrid - First Drive Review",
    channel: "OnlyCars Australia",
    views: "1.2M",
    uploaded: "2 weeks ago",
    duration: "18:42",
    thumbnail: "/assets/banner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=example1"
  },
  {
    id: 2,
    title: "Is the BMW M5 Touring the BEST Super Wagon?",
    channel: "OnlyCars Australia",
    views: "845K",
    uploaded: "3 weeks ago",
    duration: "22:15",
    thumbnail: "/assets/banner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=example2"
  },
  {
    id: 3,
    title: "Mercedes EQS SUV vs BMW iX - Luxury EV Showdown",
    channel: "OnlyCars Australia",
    views: "623K",
    uploaded: "1 month ago",
    duration: "25:08",
    thumbnail: "/assets/banner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=example3"
  },
  {
    id: 4,
    title: "Bugatti Chiron Super Sport - Ultimate Hypercar Review",
    channel: "AutoDrive",
    views: "2.4M",
    uploaded: "4 weeks ago",
    duration: "19:37",
    thumbnail: "/assets/banner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=example4"
  },
  {
    id: 5,
    title: "2024 Ford Mustang GT - Full Drive & Sound Test",
    channel: "Car Enthusiast",
    views: "912K",
    uploaded: "5 days ago",
    duration: "17:12",
    thumbnail: "/assets/banner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=example5"
  },
  {
    id: 6,
    title: "Tesla Model S Plaid - Insane Speed Test",
    channel: "Electric Cars Hub",
    views: "1.8M",
    uploaded: "2 weeks ago",
    duration: "21:45",
    thumbnail: "/assets/banner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=example6"
  }
];

//Buying tools
export const buyingToolsData: BuyingTool[] = [
  {
    id: 1,
    title: "Need Help With Finance?",
    description:
      "Get yourself ready to buy with pre-approved finance tailored to your needs.",
    buttonText: "Get pre-approved",
    href: "/finance",
    icon: "finance",
  },
  {
    id: 2,
    title: "Sell Your Car",
    description:
      "Sell your car hassle-free with local interested buyers in your area.",
    buttonText: "Get started",
    href: "/sellYourCar",
    icon: "sell",
  },
  {
    id: 3,
    title: "Find Your Car",
    description:
      "Let our advanced car finder service get you the best deal on your dream car.",
    buttonText: "Get started",
    href: "/buyCars",
    icon: "search",
  },
  {
    id: 4,
    title: "Research Cars",
    description:
      "Read news and reviews from some of the best automotive writers in the industry.",
    buttonText: "Get started",
    href: "/news",
    icon: "research",
  },
];

//Utes tabs 
export const utesTabs = [
  { key: "fordRanger", label: "Ford Ranger" },
  { key: "fordEverest", label: "Ford Everest" },
  { key: "isuzuDMax", label: "Isuzu D Max" },
  { key: "toyotaHilux", label: "Toyota Hilux" },
  { key: "nissanNavara", label: "Nissan Navara" },
  { key: "mazdaBT-50", label: "Mazda BT-50" },
  { key: "ram1500", label: "Ram 1500" },
  { key: "volkswagenAmarok", label: "Volkswagen Amarok" },
];

//SUVs tabs
export const suvTabs = [
  { key: "mitsubishiOutlander", label: "Mitsubishi Outlander" },
  { key: "kiaSportage", label: "Kia Sportage" },
  { key: "mazdaCX-5", label: "Mazda CX-5" },
  { key: "teslaModelY", label: "Tesla Model Y" },
  { key: "hyundaiTucson", label: "Hyundai Tucson" },
  { key: "nissanX-Trail", label: "Nissan X-Trail" },
  { key: "toyotaPrado", label: "Toyota Prado" },
  { key: "mGZS", label: "MG ZS" },
];

//Sedan Tabs
export const sedanTabs = [
  { key: "toyotaCorolla", label: "Toyota Corolla" },
  { key: "hyundaii30", label: "Hyundai i30" },
  { key: "mazda3", label: "Mazda 3" },
  { key: "hondaCivic", label: "Honda Civic" },
  { key: "toyotaYaris", label: "Toyota Yaris" },
  { key: "kiaCerato", label: "Kia Cerato" },
  { key: "holdenCommodore", label: "Holden Commodore" },
  { key: "toyotaCamry", label: "Toyota Camry" },
  { key: "kiaRio", label: "Kia Rio" },
  { key: "Subaru Impreza", label: "Subaru Impreza" },
];

//EV tabs

export const evTabs = [
  { key: "teslaModel3", label: "Tesla Model 3" },
  { key: "teslaModelY", label: "Tesla Model Y" },
  { key: "bYDAtto3", label: "BYD Atto 3" },
  { key: "mGZS", label: "MG ZS" },
  { key: "volvoXC40", label: "Volvo XC40" },
  { key: "volvoC40", label: "Volvo C40" },
  { key: "polestar2", label: "Polestar 2" },
  { key: "kiaEV6", label: "Kia EV6" },
  { key: "mercedes-BenzEQA", label: "Mercedes-Benz EQA" },
  { key: "kiaNiro", label: "Kia Niro" },
];

//Cheap car tabs
export const cheapCarTabs = [
  { key: "200000", label: "Under 2 Lakhs" },
  { key: "400000", label: "Under 4 Lakhs" },
  { key: "600000", label: "Under 6 Lakhs" },
  { key: "800000", label: "Under 8 Lakhs" },
  
];

//Inspection cards
export const inspectionCards = [
  {
    icon: <GiAutoRepair size={22} />,
    color: "#105F7A",
    title: "Mechanical Inspection",
    subtitle:
      "Engine, transmission, brakes, suspension — 200+ point check by certified mechanics.",
  },
  {
    icon: <FaEye size={22} />,
    color: "#105F7A",
    title: "Body & Paint Analysis",
    subtitle:
      "Paint depth readings, panel alignment, rust detection, and accident damage assessment.",
  },
  {
    icon: <TbReportSearch  size={22} />,
    color: "#105F7A",
    title: "History Report",
    subtitle:
      "Comprehensive PPSR check including finance owing, stolen status, and write-off history.",
  },
  {
    icon: <FaRoad size={22} />,
    color: "#105F7A",
    title: "Road Test",
    subtitle:
      "Full road test evaluating performance, handling, noise levels, and driving dynamics.",
  },
];

export const inspectionPlans: InspectionPlan[] = [
  {
    id: 1,
    title: "Essential",
    price: 149,
    buttonText: "Choose Plan",
    features: [
      "150+ Point Check",
      "History Report",
      "Digital Report",
      "48hr Turnaround",
    ],
  },
  {
    id: 2,
    title: "Premium",
    price: 249,
    popular: true,
    buttonText: "Get Started",
    features: [
      "200+ Point Check",
      "History Report",
      "Road Test",
      "Paint Analysis",
      "24hr Turnaround",
      "Phone Consultation",
    ],
  },
  {
    id: 3,
    title: "Dealer",
    price: 399,
    buttonText: "Choose Plan",
    features: [
      "300+ Point Check",
      "Full History Report",
      "Extended Road Test",
      "Paint & Body Analysis",
      "Same Day Report",
      "Dedicated Inspector",
      "Warranty Assessment",
    ],
  },
];

//Finance Cards
export const financeCards = [
  {
    icon: <FaPercent  size={22} />,
    color: "#105F7A",
    title: "Competitive Rates",
    subtitle:
      "Access rates from 4.99% p.a. across our panel of 30+ lenders.",
  },
  {
    icon: <LuShieldCheck size={22} />,
    color: "#105F7A",
    title: "No Hidden Fees",
    subtitle:
      "Transparent pricing with no surprise charges or balloon payments.",
  },
  {
    icon: <IoIosFlash  size={22} />,
    color: "#105F7A",
    title: "Fast Approval",
    subtitle:
      "Get pre-approved in as little as 60 seconds with instant decisions.",
  },
  {
    icon: <TbReportSearch  size={22} />,
    color: "#105F7A",
    title: "Flexible Terms",
    subtitle:
      "Choose repayment terms from 1 to 7 years to suit your budget.",
  },
];

export const financeWorkingCards = [
  {
    icon: <RiNumber1  size={22} />,
    color: "#105F7A",
    title: "Apply Online",
    subtitle:
      "Complete a simple application in under 5 minutes.",
  },
  {
    icon: <RiNumber2  size={22} />,
    color: "#105F7A",
    title: "Get Approved",
    subtitle:
      "Receive your pre-approval and start shopping with confidence.",
  },
  {
    icon: <RiNumber3   size={22} />,
    color: "#105F7A",
    title: "Drive Away",
    subtitle:
      "Finalise your purchase and drive away in your dream car.",
  },
 
];

//About page
export const aboutStatsData = [
  {
    icon: <FaCarSide size={32} className="text-orange-500" />,
    count: "500K+",
    label: "Cars Listed",
  },
  {
    icon: <FaFaceLaugh  size={32} className="text-orange-500" />,
    count: "2M+",
    label: "Happy Customers",
  },
  {
    icon: <HiUserGroup size={32} className="text-orange-500" />,
    count: "5,000+",
    label: "Trusted Dealers",
  },
  {
    icon: <FaBusinessTime size={32} className="text-orange-500" />,
    count: "15+",
    label: "Years Experience",
  },
];


export const ourValuesCards = [
  {
    icon: <IoShieldCheckmarkSharp   size={22} />,
    color: "#105F7A",
    title: "Trust & Transparency",
    subtitle:
      "Every listing is verified. No hidden fees, no surprises — just honest car buying.",
  },
  {
    icon: <FaHeart size={22} />,
    color: "#105F7A",
    title: "Customer First",
    subtitle:
      "Your satisfaction drives everything we do. We're here to make car buying effortless.",
  },
  {
    icon: <FaArrowTrendUp   size={22} />,
    color: "#105F7A",
    title: "Innovation",
    subtitle:
      "We leverage cutting-edge technology to deliver the best automotive marketplace experience.",
  },
  {
    icon: <TbCertificate  size={22} />,
    color: "#105F7A",
    title: "Excellence",
    subtitle:
      "We hold ourselves to the highest standards in every interaction and transaction.",
  },
];


export const leadershipCards = [
  {
    icon: <IoPersonSharp   size={22} />,
    color: "#105F7A",
    title: "Andrew Garfield",
    subtitle:
      "CEO & Co-Founder",
  },
  {
    icon: <IoPersonSharp size={22} />,
    color: "#105F7A",
    title: "Jacob Elordi",
    subtitle:
      "CTO",
  },
  {
    icon: <IoPersonSharp   size={22} />,
    color: "#105F7A",
    title: "Paul Wesley",
    subtitle:
      "Head of Operations",
  },
  {
    icon: <IoPersonSharp  size={22} />,
    color: "#105F7A",
    title: "Peter Parker",
    subtitle:
      "Head of Partnerships",
  },
];



//Help Page

export const helpPageData: BuyingTool[] = [
  {
    id: 1,
    title: "Need Help With Finance?",
    description:
      "Get yourself ready to buy with pre-approved finance tailored to your needs.",
    buttonText: "Get pre-approved",
    href: "/finance",
    icon: "finance",
  },
  {
    id: 2,
    title: "Sell Your Car",
    description:
      "Sell your car hassle-free with local interested buyers in your area.",
    buttonText: "Get started",
    href: "/sellYourCar",
    icon: "sell",
  },
  {
    id: 3,
    title: "Find Your Car",
    description:
      "Let our advanced car finder service get you the best deal on your dream car.",
    buttonText: "Get started",
    href: "/buyCars",
    icon: "search",
  },
  {
    id: 4,
    title: "Research Cars",
    description:
      "Read news and reviews from some of the best automotive writers in the industry.",
    buttonText: "Get started",
    href: "/news",
    icon: "research",
  },
];

//Contact Us
export const contactInfoCards = [
  {
    icon: FiPhone,
    title: "Phone",
    value: "1800 ONLY CARS",
    description: "Mon-Fri 8am-8pm AEST",
  },
  {
    icon: FiMail,
    title: "Email",
    value: "support@onlycars.com",
    description: "We reply within 24 hours",
  },
  {
    icon: FiMapPin,
    title: "Head Office",
    value: "123 Collins Street",
    description: "Melbourne, VIC 3000",
  },
  {
    icon: FiClock,
    title: "Business Hours",
    value: "Mon - Fri: 8am - 8pm",
    description: "Sat - Sun: 9am - 5pm AEST",
  },
];


//FAQ Data

export const faqData = {
  buying: [
    {
      question: "How do I purchase a vehicle on OnlyCars?",
      answer:
        "Browse available vehicles, select the one you're interested in, and contact the seller or dealership directly through the platform to proceed with the purchase."
    },
    {
      question: "Are all vehicles inspected before listing?",
      answer:
        "Many vehicles listed on OnlyCars go through inspection processes by dealerships or third-party inspectors, ensuring transparency and reliability for buyers."
    },
    {
      question: "Can I test drive a vehicle before buying?",
      answer:
        "Yes. Most sellers and dealerships allow test drives. You can schedule a test drive by contacting the seller directly through the listing page."
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "Payment methods depend on the seller or dealership. Typically accepted methods include bank transfers, financing options, and certified payments."
    }
  ],

  selling: [
    {
      question: "How do I list my car for sale?",
      answer:
        "Create an account, upload vehicle details, photos, pricing, and specifications. Once submitted, your listing will be reviewed and published on OnlyCars."
    },
    {
      question: "What does it cost to list a vehicle?",
      answer:
        "Listing costs depend on the package you select. We offer flexible plans suitable for individual sellers and professional dealerships."
    },
    {
      question: "How long does a listing stay active?",
      answer:
        "Listings typically remain active for the duration specified in your selected plan. You can renew or update the listing anytime from your dashboard."
    }
  ],

  finance: [
    {
      question: "What interest rates are available?",
      answer:
        "Interest rates depend on your credit profile, lender, and financing terms. OnlyCars partners with multiple lenders to provide competitive rates."
    },
    {
      question: "How quickly can I get approved?",
      answer:
        "Many finance applications receive approval within a few hours to one business day depending on documentation and lender review."
    },
    {
      question: "Can I refinance my existing car loan?",
      answer:
        "Yes. Refinancing options are available through our finance partners, allowing you to potentially lower your interest rate or monthly payments."
    }
  ]
};


//Return Policy

export const returnPolicyData: BuyingTool[] = [
  {
    id: 1,
    title: "7-Day Money Back Guarantee",
    description:
      "If you're not completely satisfied with your purchase, you may return the vehicle within 7 days of delivery for a full refund. The vehicle must be in the same condition as when delivered, with no additional kilometres exceeding 500km from the odometer reading at delivery.",
    buttonText: "Get pre-approved",
    href: "/finance",
    icon: "finance",
  },
  {
    id: 2,
    title: "Eligibility Requirements",
    description:
      "To be eligible for a return, the vehicle must: have been purchased directly through OnlyCars; be returned within 7 days of delivery; not have been involved in any accidents, incidents, or damage; have fewer than 500km added since delivery; have all original documentation, keys, and accessories included.",
    buttonText: "Get started",
    href: "/sellYourCar",
    icon: "sell",
  },
  {
    id: 3,
    title: "How to Initiate a Return",
    description:
      "Contact our support team at 1800 ONLY CARS or email returns@onlycars.com.au within the 7-day window. Our team will arrange collection of the vehicle and process your refund within 5-10 business days of receiving the returned vehicle.",
    buttonText: "Get started",
    href: "/buyCars",
    icon: "search",
  },
  {
    id: 4,
    title: "Non-Returnable Items",
    description:
      "Vehicles purchased at auction, vehicles with aftermarket modifications made post-delivery, or vehicles purchased through private dealer arrangements outside the OnlyCars platform are not eligible for returns under this policy.",
    buttonText: "Get started",
    href: "/news",
    icon: "research",
  },
  {
    id: 5,
    title: "Exchange Policy",
    description:
      "Prefer a different vehicle? We offer a seamless exchange within 14 days of purchase. Simply contact our team and we'll help you find the right car. Any price difference will be settled at the time of exchange.",
    buttonText: "Get started",
    href: "/news",
    icon: "sell",
  },
];

//Privacy POlicy
export const privacyPolicyData = [
  {
    id: 1,
    title: "Information We Collect",
    description:
      "We collect information you provide directly, including name, email, phone number, and address when you create an account. We also collect vehicle search preferences, transaction data, and communication records. Automatically collected data includes IP address, browser type, device information, and usage patterns through cookies and similar technologies."
  },
  {
    id: 2,
    title: "How We Use Your Information",
    description:
      "Your information enables us to provide and personalise our marketplace services, process transactions and deliver vehicles, communicate about your account, orders, and promotions, improve our platform and develop new features, prevent fraud and ensure platform security, and comply with legal obligations while resolving disputes."
  },
  {
    id: 3,
    title: "Information Sharing",
    description:
      "We share information with sellers and dealers when you express interest in a vehicle, finance partners when you apply for car finance, inspection service providers when you book an assessment, and delivery partners for vehicle logistics. We never sell your personal information to third parties for marketing purposes."
  },
  {
    id: 4,
    title: "Data Security",
    description:
      "We employ bank-grade 256-bit SSL encryption for all data transmissions. Your payment information is processed through PCI-DSS compliant payment processors. We conduct regular security audits and penetration testing to ensure the highest level of data protection."
  },
  {
    id: 5,
    title: "Your Rights",
    description:
      "Under the Australian Privacy Act 1988, you have the right to access your personal information, request correction of inaccurate data, opt out of marketing communications, and request deletion of your account and associated data. To exercise these rights, contact our Privacy Officer at privacy@onlycars.com.au."
  },
  {
    id: 6,
    title: "Cookies & Tracking",
    description:
      "We use essential cookies for platform functionality, analytics cookies to understand usage patterns, and preference cookies to remember your settings. You can manage cookie preferences through your browser settings. For more details, see our Cookie Policy."
  },
  {
    id: 7,
    title: "Updates to This Policy",
    description:
      "We may update this policy periodically. Material changes will be notified via email or a prominent notice on our platform. Continued use of our services after updates constitutes acceptance of the revised policy."
  }
];

//Terms of Service
export const termsOfServiceData = [
  {
    id: 1,
    title: "Acceptance of Terms",
    description:
      "By accessing or using the OnlyCars platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use our services."
  },
  {
    id: 2,
    title: "Account Registration",
    description:
      "You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You must be at least 18 years old to use our platform."
  },
  {
    id: 3,
    title: "Vehicle Listings",
    description:
      "Sellers must ensure all vehicle information is accurate, including condition, history, and pricing. OnlyCars reserves the right to remove listings that contain false or misleading information. We do not guarantee the accuracy of third-party vehicle history reports."
  },
  {
    id: 4,
    title: "Transactions",
    description:
      "OnlyCars acts as a marketplace facilitating transactions between buyers and sellers. While we provide tools for finance, inspection, and delivery, the sale agreement is between the buyer and seller. All transactions are subject to Australian Consumer Law."
  },
  {
    id: 5,
    title: "Fees & Payments",
    description:
      "Listing fees, subscription plans, and transaction fees are outlined on our pricing page. All prices are in Australian Dollars and inclusive of GST unless stated otherwise. Fees are non-refundable except as required by law or our Returns Policy."
  },
  {
    id: 6,
    title: "Intellectual Property",
    description:
      "All content on the OnlyCars platform, including logos, text, images, and software, is owned by OnlyCars or its licensors and is protected by Australian and international intellectual property laws. You may not reproduce, distribute, or modify any content without prior written consent."
  },
  {
    id: 7,
    title: "Limitation of Liability",
    description:
      "To the maximum extent permitted by law, OnlyCars shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform. Our total liability shall not exceed the fees paid by you in the 12 months preceding the claim."
  },
  {
    id: 8,
    title: "Dispute Resolution",
    description:
      "Any disputes arising from these terms shall be resolved through mediation in Melbourne, Victoria, in accordance with Australian law. If mediation is unsuccessful, disputes may be referred to the relevant court of competent jurisdiction."
  },
  {
    id: 9,
    title: "Termination",
    description:
      "We may suspend or terminate your account at any time for violation of these terms or for any other reason at our sole discretion. Upon termination, your right to access the platform ceases immediately."
  }
];


//Refund Policy
export const refundPolicy = [
  {
    icon: <SiTicktick size={22} />,
    color: "#105F7A",
    title: "Eligible Refunds",
    subtitle:
      "Full refunds are available when: a vehicle is returned within our 7-day money back guarantee period; a vehicle is materially different from its listing description; a seller fails to deliver the vehicle as agreed; duplicate or erroneous charges are processed.",
  },
  {
    icon: <MdOutlineAccessTimeFilled size={22} />,
    color: "#105F7A",
    title: "Refund Timeline",
    subtitle:
      "Refund requests are reviewed within 2 business days. Once approved: credit card refunds appear within 5-7 business days; bank transfer refunds are processed within 3-5 business days; finance cancellations are coordinated with the lending partner and may take up to 14 business days.",
  },
  {
    icon: <FaMoneyCheckAlt  size={22} />,
    color: "#105F7A",
    title: "Partial Refunds",
    subtitle:
      "Partial refunds may apply when: the vehicle has been used beyond the 500km allowance during the return period; there is minor wear or damage to the vehicle not present at delivery; administrative or processing fees have been incurred. The partial refund amount will be communicated before processing.",
  },
  {
    icon: <GoStop size={22} />,
    color: "#105F7A",
    title: "Non-Refundable Items",
    subtitle:
      "The following are not eligible for refund: inspection fees once the inspection has been completed; premium listing upgrade fees once the listing has been published; delivery fees once the vehicle has been dispatched; vehicles purchased at auction events.",
  },
];

//Cookie Policy
export const cookiePolicyData = [
  {
    id: 1,
    title: "What Are Cookies?",
    description:
      "Cookies are small text files stored on your device when you visit our website. They help us provide a better user experience by remembering your preferences, analysing traffic, and enabling certain platform features."
  },
  {
    id: 2,
    title: "Essential Cookies",
    description:
      "These cookies are necessary for the platform to function properly. They enable core features like user authentication, shopping cart functionality, and security. You cannot opt out of essential cookies as the platform cannot operate without them."
  },
  {
    id: 3,
    title: "Analytics Cookies",
    description:
      "We use analytics cookies (including Google Analytics) to understand how visitors interact with our platform. This data helps us improve performance, content, and user experience. Analytics data is aggregated and anonymised."
  },
  {
    id: 4,
    title: "Preference Cookies",
    description:
      "These cookies remember your settings and preferences, such as language, region, search filters, and display preferences. They make your experience more personalised and convenient across visits."
  },
  {
    id: 5,
    title: "Marketing Cookies",
    description:
      "Marketing cookies track your browsing activity to deliver relevant advertisements. They may be set by our advertising partners and used to build a profile of your interests. You can opt out of marketing cookies at any time."
  },
  {
    id: 6,
    title: "Managing Cookies",
    description:
      "You can control cookies through your browser settings. Most browsers allow you to block or delete cookies. Please note that disabling certain cookies may affect platform functionality. You can also manage your preferences through our cookie consent banner."
  },
  {
    id: 7,
    title: "Third-Party Cookies",
    description:
      "Some cookies are placed by third-party services that appear on our pages, including payment processors, analytics providers, and social media platforms. We do not control these cookies and recommend reviewing the respective third-party privacy policies."
  }
];

//Disclaimer
export const disclaimerData = [
  {
    id: 1,
    title: "General Disclaimer",
    description:
      "The information provided on the OnlyCars platform is for general informational purposes only. While we strive to keep all information accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information, products, services, or related graphics contained on the platform."
  },
  {
    id: 2,
    title: "Vehicle Information",
    description:
      "Vehicle listings are provided by third-party sellers and dealers. OnlyCars does not independently verify all listing details, including but not limited to vehicle condition, mileage, history, or pricing accuracy. Buyers are strongly encouraged to conduct their own inspections and obtain independent vehicle history reports before purchase."
  },
  {
    id: 3,
    title: "Financial Information",
    description:
      "Any finance calculators, rate comparisons, or financial information provided on this platform are for illustrative purposes only and do not constitute financial advice. Actual rates, terms, and eligibility may vary. We recommend consulting with a licensed financial advisor before making any financial decisions."
  },
  {
    id: 4,
    title: "External Links",
    description:
      "Our platform may contain links to external websites that are not operated by OnlyCars. We have no control over the content, privacy policies, or practices of any third-party sites. Inclusion of any link does not imply endorsement or recommendation by OnlyCars."
  },
  {
    id: 5,
    title: "Limitation of Liability",
    description:
      "In no event shall OnlyCars, its directors, employees, partners, agents, suppliers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the platform."
  },
  {
    id: 6,
    title: "Professional Advice",
    description:
      "Content on this platform does not constitute professional advice (legal, financial, mechanical, or otherwise). Always seek the advice of qualified professionals with any questions regarding vehicle purchases, finance, insurance, or legal matters."
  },
  {
    id: 7,
    title: "Changes",
    description:
      "OnlyCars reserves the right to modify this disclaimer at any time without prior notice. By continuing to use the platform after changes are posted, you accept the revised disclaimer."
  }
];

//Sell Car Page
export const sellCarFaqData = [
  {
    question: "How long does an ad last at OnlyCars?",
    answer:
      "Listings on OnlyCars typically remain active for 30 days. During this time, your vehicle is visible to thousands of buyers searching the platform. If your car hasn't sold within that period, you can easily renew or update your listing to keep it active.",
  },
  {
    question: "How many photographs should I include when selling a car online?",
    answer:
      "Including multiple high-quality photographs greatly increases buyer interest. We recommend adding at least 8–10 clear images showing the exterior, interior, dashboard, tyres, engine bay, and any special features. Well-lit photos from different angles help buyers trust your listing.",
  },
  {
    question: "What's the best way to write descriptions?",
    answer:
      "A good car description should be honest, detailed, and easy to read. Mention key specifications such as mileage, service history, condition, modifications, and standout features. Highlight what makes the vehicle unique and be transparent about any minor issues.",
  },
  {
    question: "How do I value my car?",
    answer:
      "You can estimate your vehicle's value by researching similar listings on OnlyCars or other marketplaces. Consider factors such as the car's age, mileage, condition, location, and demand. Pricing your car competitively helps attract serious buyers quickly.",
  },
  {
    question: "How do I spot a scam or fraud sale?",
    answer:
      "Be cautious of buyers or sellers requesting unusual payment methods, asking for personal financial details, or offering deals that seem too good to be true. Always communicate through the platform, meet in safe public places, and verify payment before releasing the vehicle.",
  },
  {
    question: "How do I receive leads?",
    answer:
      "When buyers are interested in your listing, they can contact you directly through the OnlyCars platform. You will receive notifications or enquiries containing the buyer's details so you can respond and arrange inspections or negotiations.",
  },
  {
    question: "Can I contact car sellers?",
    answer:
      "Yes. Buyers can easily contact sellers through the enquiry options provided on each listing. You can send messages or make arrangements to inspect the car directly with the seller.",
  },
  {
    question:
      "What is the best practice for buying and selling privately and safely?",
    answer:
      "Always meet in a public location, bring someone with you if possible, and verify identification before completing a transaction. For payments, use secure and traceable methods such as bank transfers. Avoid sharing unnecessary personal or financial information.",
  },
  {
    question: "Can I sell a car that is under finance?",
    answer:
      "Yes, but the outstanding finance must be settled before the vehicle ownership can be transferred to the buyer. Many sellers choose to clear the loan during the sale process using the payment received from the buyer.",
  },
  {
    question: "Do I need a Motor Dealer licence to sell my car?",
    answer:
      "No. Private individuals can sell their own vehicles without needing a motor dealer licence. However, selling multiple vehicles regularly for profit may require dealer licensing depending on local regulations.",
  },
  {
    question: "Does my car need a roadworthy certificate to be sold?",
    answer:
      "In many states and territories, a roadworthy certificate is required before transferring ownership. Requirements vary depending on the location, so it's best to check your local regulations before listing your vehicle.",
  },
];


//Finance Page Data
export const financeProgressData = [
  { key: 1, label: "Eligibilty" },
  { key: 2, label: "Info" },
  { key: 3, label: "Employment" },
  { key: 4, label: "Documents" },
  { key: 5, label: "Approval" },
];

//Inspection Form 
export const inspectionProgressData = [
  { key: 1, label: "Vehicle" },
  { key: 2, label: "Location" },
  { key: 3, label: "Payment" },
  { key: 4, label: "Confirmation" },
];

