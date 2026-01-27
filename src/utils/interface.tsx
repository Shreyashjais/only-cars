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

  export interface ApiResponse<T> {
    status: boolean;
    data: T;
  }
  
  
  export interface Brand {
    id: number;
    name: string;
    slug: string;
    logo: string | null;
    is_active: number;
    created_at: string | null;
    updated_at: string | null;
  }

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

  
  
  