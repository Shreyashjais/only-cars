import { CiSearch } from "react-icons/ci";
import { GoShieldCheck } from "react-icons/go";
import { LuHandshake } from "react-icons/lu";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaBolt, FaCamera, FaCogs, FaUserCog } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";
import { FaCarSide } from "react-icons/fa";
import { FaChair } from "react-icons/fa6";
import { FaTools } from "react-icons/fa";
import { FaHome, FaStore } from "react-icons/fa";
import { GiCarSeat, GiCarWheel } from "react-icons/gi";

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
  },
];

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
        { label: "Normal", value: "normal" },
        { label: "Check Engine On", value: "check-engine" },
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