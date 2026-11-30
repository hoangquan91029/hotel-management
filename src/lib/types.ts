import type { PriceSnapshot, PricingSegment } from "../domain/pricing/engine";
export interface Hotel {
  id: string;
  name: string;
  currency: string;
  timezone: string;
  address: string;
  phone: string;
  logo: string;
  primaryColor: string;
  allowDebt: boolean;
  cleaningRequired: boolean;
}
export interface Member {
  id: string;
  hotelId: string;
  role: string;
  permissions: string[];
  active: boolean;
  hotel: Hotel;
}
export interface Floor {
  id: string;
  name: string;
  active: boolean;
  sortOrder: number;
}
export interface Category {
  id: string;
  name: string;
  active: boolean;
}
export interface Plan {
  id: string;
  name: string;
  firstHour: number;
  subsequentHour: number;
  daily: number;
  overnight: number;
  active: boolean;
  hourlyEnabled: boolean;
  dailyEnabled: boolean;
  overnightEnabled: boolean;
  categories: { categoryId: string }[];
}
export interface Policy {
  hourlyGrace: number;
  overtimeGrace: number;
  overtimePrice: number;
  overnightCheckoutHour: number;
  version: number;
  conversionAfterHours: number | null;
  conversionRentalType: string | null;
  conversionPlanId: string | null;
}
export interface Config {
  hotel: Hotel;
  member: Member;
  floors: Floor[];
  categories: Category[];
  plans: Plan[];
  facilities: { id: string; name: string }[];
  policy: Policy;
}
export interface Estimate {
  segments?: PricingSegment[];
  total: number;
  roomTotal?: number;
  extrasTotal?: number;
  base: number;
  hourlyFee: number;
  overtimeFee: number;
  elapsedMinutes: number;
  billableHours: number;
  overtimeHours: number;
  overdueMinutes: number;
  deadline: string | null;
  rentalType: string;
  tariffName: string;
  converted: boolean;
}
export interface Room {
  id: string;
  name: string;
  floorId: string;
  categoryId: string;
  capacity: number;
  active: boolean;
  notes: string;
  operationalStatus: string;
  customPrices: Record<
    string,
    {
      firstHour: number;
      subsequentHour: number;
      daily: number;
      overnight: number;
    }
  > | null;
  floor: Floor;
  category: Category;
  status: string;
  facilities: { facilityId: string; facility: { name: string } }[];
  estimate: Estimate | null;
  stay: {
    id: string;
    rentalType: string;
    checkIn: string;
    deadline: string | null;
    plannedCheckout: string | null;
    charges: { id: string; description: string; amount: number }[];
    guests: { customer: { id: string; name: string }; primary: boolean }[];
    currentSnapshot: PriceSnapshot;
    pricingChanges: { id: string; startsAt: string; snapshot: PriceSnapshot }[];
    snapshot: { data: PriceSnapshot };
  } | null;
}
export interface Customer {
  id: string;
  name: string;
  identityMasked: string;
  phoneMasked: string;
  notes: string;
  visits: number;
  lastVisit: string | null;
}
export interface Invoice {
  id: string;
  number: string;
  total: number;
  discount: number;
  issuedBy: string;
  createdAt: string;
  payments: { id: string; amount: number; method: string; createdAt: string }[];
  items: { id: string; description: string; amount: number }[];
  hotelSnapshot: Hotel & { roomName: string };
  detail: Estimate;
  stay: { checkIn: string; checkOut: string; rentalType: string; room: Room };
}
export interface Report {
  collected: number;
  outstanding: number;
  occupancy: number;
  checkIns: number;
  checkOuts: number;
  daily: { date: string; revenue: number }[];
  roomRevenue: Record<string, number>;
  rentalTypes: Record<string, number>;
}
export interface Audit {
  id: string;
  action: string;
  entityId: string;
  createdAt: string;
}
export interface Dashboard {
  rooms: Room[];
  today: Report;
  trend: Report;
  recent: Audit[];
  now: string;
}
