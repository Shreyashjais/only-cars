export type LeadType = "price" | "callback" | "test_drive";

interface LeadData {
  id: number;
  user_id: number | null;
  type: LeadType;
  name: string;
  phone: string;
  created_at: string;
  updated_at: string;
  resource_url: string;
}

export interface CreateLeadResponse {
  status: boolean;
  message: string;
  data: LeadData;
}

export interface LeadPayload {
    type: LeadType;
    name: string;
    phone: string;
    used_car_id?: number;
    car_variant_id?: number;
}