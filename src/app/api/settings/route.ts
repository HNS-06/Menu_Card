import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    let settings = await prisma.restaurantSettings.findUnique({
      where: { id: 'default-restaurant' },
    });

    if (!settings) {
      settings = await prisma.restaurantSettings.create({
        data: { id: 'default-restaurant' },
      });
    }

    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    console.error('Failed to fetch restaurant settings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch restaurant settings' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      logo,
      coverImage,
      description,
      phone,
      address,
      mapLocation,
      openingHours,
      currency,
      taxRate,
      serviceCharge,
      theme,
    } = body;

    const settings = await prisma.restaurantSettings.upsert({
      where: { id: 'default-restaurant' },
      update: {
        name,
        logo,
        coverImage,
        description,
        phone,
        address,
        mapLocation,
        openingHours,
        currency,
        taxRate: parseFloat(taxRate) || 0,
        serviceCharge: parseFloat(serviceCharge) || 0,
        theme,
      },
      create: {
        id: 'default-restaurant',
        name,
        logo,
        coverImage,
        description,
        phone,
        address,
        mapLocation,
        openingHours,
        currency,
        taxRate: parseFloat(taxRate) || 0,
        serviceCharge: parseFloat(serviceCharge) || 0,
        theme,
      },
    });

    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    console.error('Failed to update restaurant settings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update restaurant settings' },
      { status: 500 }
    );
  }
}
