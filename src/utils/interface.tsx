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
  