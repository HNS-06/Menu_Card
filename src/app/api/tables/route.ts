import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const tables = await prisma.restaurantTable.findMany({
      orderBy: { number: 'asc' },
    });

    return NextResponse.json({ success: true, data: tables });
  } catch (error) {
    console.error('Failed to fetch tables:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tables' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { number } = body;

    const formattedNum = String(number).padStart(2, '0');

    const existing = await prisma.restaurantTable.findUnique({
      where: { number: formattedNum },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: `Table ${formattedNum} already exists` },
        { status: 400 }
      );
    }

    const table = await prisma.restaurantTable.create({
      data: {
        number: formattedNum,
        sessionCode: `SESS-${formattedNum}-${Date.now().toString().slice(-4)}`,
      },
    });

    return NextResponse.json({ success: true, data: table });
  } catch (error) {
    console.error('Failed to create table:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create table' },
      { status: 500 }
    );
  }
}
