// Enums
export enum SeatType {
  NORMAL = 'normal',
  SEMI_SLEEPER = 'semi-sleeper',
  SLEEPER = 'sleeper'
}

export enum DepartureSlot {
  MORNING = 'morning',
  AFTERNOON = 'afternoon',
  EVENING = 'evening',
  NIGHT = 'night'
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female'
}

export enum SleeperLevel {
  UPPER = 'upper',
  LOWER = 'lower'
}

export interface Stop {
  stopName: string;
  departureTime?: string;
  arrivalTime?: string;
}

export interface Bus {
  id: string;
  name: string;
  stops: Stop[];
  availableSeats: number;
  price: number;
  seatTypes: SeatType[];
  isAC: boolean;
}

export interface Seat {
  seatNumber: number;
  isAvailable: boolean;
  row: number;
  column: number;
  seatType: SeatType;
  sleeperLevel?: SleeperLevel;
}

export interface BusWithSeats extends Bus {
  seats: Seat[];
}

export interface PassengerDetails {
  name: string;
  age: number;
  gender: Gender;
}

export interface BookingRequest {
  busId: string;
  seats: number[];
  passengerDetails: PassengerDetails[];
}

export interface BookingResponse {
  message: string;
  id: string;
  seatsBooked: number[];
  totalPrice: number;
}

export interface BusSearchParams {
  departureCity: string;
  arrivalCity: string;
  date: string;
  seatType?: SeatType;
  isAC?: boolean;
  departureSlot?: DepartureSlot;
  page?: number;
  pageSize?: number;
}

export interface BusSearchResponse {
  page: number;
  pageSize: number;
  totalPages: number;
  totalBuses: number;
  buses: Bus[];
}

// Component-specific types
export interface BusListItem {
  id: string;
  name: string;
}

export interface BusDetails {
  name: string;
  price: number;
}