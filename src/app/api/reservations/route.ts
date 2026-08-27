import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const reservations = await prisma.tableReservation.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: reservations });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch reservations' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { customerName, phone, email, date, time, guestsCount, notes } = await request.json();

    if (!customerName || !phone || !date || !time) {
      return NextResponse.json({ success: false, error: 'Name, phone, date, and time are required' }, { status: 400 });
    }

    const reservation = await prisma.tableReservation.create({
      data: {
        customerName,
        phone,
        email: email || null,
        date,
        time,
        guestsCount: parseInt(guestsCount) || 2,
        status: 'CONFIRMED',
        notes: notes || null,
      },
    });

    return NextResponse.json({ success: true, data: reservation, message: 'Table reservation confirmed!' });
  } catch (error) {
    console.error('Reservation error:', error);
    return NextResponse.json({ success: false, error: 'Failed to complete reservation' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { reservationId, status } = await request.json();

    const updated = await prisma.tableReservation.update({
      where: { id: reservationId },
      data: { status },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update reservation' }, { status: 500 });
  }
}
