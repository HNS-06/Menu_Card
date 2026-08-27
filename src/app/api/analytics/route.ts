import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';

export async function GET() {
  try {
    const totalOrdersCount = await prisma.order.count();
    const activeItemsCount = await prisma.foodItem.count({ where: { isAvailable: true } });
    const unavailableItemsCount = await prisma.foodItem.count({ where: { isAvailable: false } });

    // Calculate total revenue from non-cancelled orders
    const orders = await prisma.order.findMany({
      where: { status: { not: 'CANCELLED' } },
    });

    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    // Most viewed items
    const mostViewed = await prisma.foodItem.findMany({
      orderBy: { viewsCount: 'desc' },
      take: 5,
      select: { id: true, name: true, price: true, viewsCount: true, ordersCount: true, image: true },
    });

    // Most ordered items
    const mostOrdered = await prisma.foodItem.findMany({
      orderBy: { ordersCount: 'desc' },
      take: 5,
      select: { id: true, name: true, price: true, viewsCount: true, ordersCount: true, image: true },
    });

    // Category distribution
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { items: true },
        },
      },
    });

    const categoryStats = categories.map((c) => ({
      name: c.name,
      count: c._count.items,
    }));

    return NextResponse.json({
      success: true,
      data: {
        totalOrdersCount,
        totalRevenue,
        activeItemsCount,
        unavailableItemsCount,
        mostViewed,
        mostOrdered,
        categoryStats,
      },
    });
  } catch (error) {
    console.error('Failed to fetch analytics:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
