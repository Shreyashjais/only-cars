


  export interface ApiResponse<T> {
    status: boolean;
    data: T;
  }
  
  //Brand API
  export interface Brand {
    id: number;
    name: string;
    slug: string;
    logo: string | null;
    is_active: number;
    created_at: string | null;
    updated_at: string | null;
  }

  //City API
  export interface City {
    id: number;
    name: string;
    slug: string;
    state: string;
    is_active: number;
    created_at: string | null;
    updated_at: string | null;
  }
  
//Used Car API
  export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
  }

  export interface CarModel {
    id: number;
    car_brand_id: number;
    body_type_id: number;
    name: string;
    slug: string;
    is_active: number;
    created_at: string;
    updated_at: string;
  }

  export interface UsedCar {
    id: number;
    car_brand_id: number;
    car_model_id: number;
    car_variant_id: number | null;
    city_id: number;
    dealer_id: number | null;
    registration_year: string;
    km_driven: number;
    owners: number;
    fuel_type: string;
    transmission: string;
    price: number;
    color: string;
    description: string | null;
    images: string; 
    is_verified: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    resource_url: string;
    brand: Brand;
    model: CarModel;
    city: City;
  }

  export interface UsedCarsPaginated {
    current_page: number;
    data: UsedCar[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
  }
  
  
  
  
  export type FilterKey = "brand" | "fuelType" | "transmission" | "owner";
  export interface FilterSection {
    key: FilterKey;
    title: string;
    options: string[];
  }

  export interface Car {
    id: string;
    title: string;
    wishlisted:boolean;
    slug: string;
    year: number;
    price: string;
    emi: string;
    kms: string;  
    fuel: string;
    transmission: string;
    owner:string;
    certified: boolean;
    rating: number;    
    location: string;
    image: string;    
  }

  //Car Slug Page
  
  export interface CarPriceCardProps {
    car: {
      title: string;
      location: string;
      price: {
        display: string;
        negotiable: boolean;
        emiStartsAt: string;
        reserveAmount: number;
      };
      actions: {
        bookTestDrive: boolean;
      };
      highlights: string[];
    };
  }

export type MediaType = "image" | "video" | "360";

export interface GalleryMedia {
  type: MediaType;
  src: string;
  poster?: string;
}

export interface CarGallery {

    media: GalleryMedia[];

}


export interface CarPrice {
  amount: number;
  display: string;
  negotiable: boolean;
  emiStartsAt: string;
  reserveAmount: number;
}


export interface CarActions {
  reserve: boolean;
  bookTestDrive: boolean;
}


export interface CarSpec {
  label: string;
  value: string;
  subValue?: string;
  icon: "owner" | "kms" | "fuel" | "registration" | "insurance" | "gear";
  badge?: string;
}


export interface InspectionSection {
  title: "Engine" | "Tires" | "Transmission" | "Exterior";
  status: string;
  statusType: "good" | "warning";
}


export interface InspectionReport {
  score: number;
  grade: string;
  summary: string;
  certifiedBy: string;
  downloadableReport: boolean;
  sections: InspectionSection[];
}


export interface CarDetail {
  id: string;
  slug: string;

  title: string;
  location: string;

  price: CarPrice;
  actions: CarActions;

  highlights: string[];

  gallery: CarGallery;

  overview: {
    description: string;
  };

  specs: CarSpec[];

  inspectionReport: InspectionReport;
}


export interface CarPriceInfo {
  title: string;
  location: string;
  price: CarPrice;
  actions: {
    bookTestDrive: boolean;
  };
  highlights: string[];
}


export type NewsCategory = "All" | "Reviews" | "Industry" | "tips";

export interface NewsItem {
  id: number;
  title: string;
  slug:string;
  category: Exclude<NewsCategory, "All">;
  image: string;
  description: string;
  date: string;
  readTime: string;
}

export interface Category {
  key: NewsCategory;
  label: string;
}

export type PriceValue = number;

export interface SearchPayload {
  make: string | null;
  model: string | null;
  bodyType: string | null;
  minPrice: PriceValue | null;
  maxPrice: PriceValue | null;
  postcode: string;
  radius: number | null;
}

export interface YoutubeReview {
  id: number;
  title: string;
  channel: string;
  views: string;
  uploaded: string;
  duration: string;
  thumbnail: string;
  youtubeUrl: string;
}

export interface BuyingTool {
  id: number;
  title: string;
  description: string;
  buttonText: string;
  href: string;
  icon: "finance" | "sell" | "search" | "research";
}

//Car listing

export interface CarListing {
  image: string;
  title: string;
  owner: string;
  year: string | number;
  kms: string;
  fuel: string;
  location: string;
  price: string;
  certified?: boolean;
  slug?: string;
}


//Inspection Page
export interface InspectionPlan {
  id: number;
  title: string;
  price: number;
  features: string[];
  popular?: boolean;
  buttonText: string;
}