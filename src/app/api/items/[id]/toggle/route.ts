import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const item = await prisma.foodItem.findUnique({
      where: { id: params.id },
    });

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'Item not found' },
        { status: 404 }
      );
    }

    const updated = await prisma.foodItem.update({
      where: { id: params.id },
      data: {
        isAvailable: !item.isAvailable,
      },
    });

    return NextResponse.json({
      success: true,
      data: updated,
      message: `Item status updated to ${updated.isAvailable ? 'Available' : 'Sold Out'}`,
    });
  } catch (error) {
    console.error('Failed to toggle availability:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to toggle item availability' },
      { status: 500 }
    );
  }
}
