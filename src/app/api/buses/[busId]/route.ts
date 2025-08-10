import { NextRequest, NextResponse } from 'next/server';
import { BusWithSeats } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ busId: string }> }
) {
  const { busId } = await params;

  // TODO: Implement bus seat layout retrieval from database
  // This is a placeholder response
  const response: Partial<BusWithSeats> = {
    id: busId,
    name: '',
    availableSeats: 0,
    price: 0,
    seatTypes: [],
    isAC: false,
    stops: [],
    seats: []
  };

  return NextResponse.json(response);
}