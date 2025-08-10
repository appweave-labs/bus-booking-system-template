import { NextRequest, NextResponse } from 'next/server';
import { BusSearchResponse, BusSearchParams, SeatType, DepartureSlot } from '@/types';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const params: BusSearchParams = {
    departureCity: searchParams.get('departureCity') || '',
    arrivalCity: searchParams.get('arrivalCity') || '',
    date: searchParams.get('date') || '',
    seatType: searchParams.get('seatType') as SeatType | undefined,
    isAC: searchParams.get('isAC') === 'true',
    departureSlot: searchParams.get('departureSlot') as DepartureSlot | undefined,
    page: parseInt(searchParams.get('page') || '1'),
    pageSize: parseInt(searchParams.get('pageSize') || '10'),
  };

  // TODO: Implement bus search logic with database
  // This is a placeholder response
  const response: BusSearchResponse = {
    page: params.page || 1,
    pageSize: params.pageSize || 10,
    totalPages: 0,
    totalBuses: 0,
    buses: []
  };

  return NextResponse.json(response);
}