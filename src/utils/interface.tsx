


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
  
  export type FilterKey = "brand" | "fuelType" | "transmission" | "owner";
  export interface FilterSection {
    key: FilterKey;
    title: string;
    options: string[];
  }

  export interface Car {
    id: string;
    title: string;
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

