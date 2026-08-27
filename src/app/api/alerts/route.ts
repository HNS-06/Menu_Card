import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const alerts = await prisma.tableAlert.findMany({
      where: { status: 'PENDING' },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: alerts });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch table alerts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { tableNumber, requestType } = await request.json();

    if (!tableNumber) {
      return NextResponse.json({ success: false, error: 'Table number is required' }, { status: 400 });
    }

    const alert = await prisma.tableAlert.create({
      data: {
        tableNumber: String(tableNumber).padStart(2, '0'),
        requestType: requestType || 'WATER',
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      data: alert,
      message: `Waiter notified for Table ${tableNumber}!`,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to alert waiter' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { alertId } = await request.json();

    const updated = await prisma.tableAlert.update({
      where: { id: alertId },
      data: { status: 'RESOLVED' },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to resolve alert' }, { status: 500 });
  }
}
