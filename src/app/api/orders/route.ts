import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const tableNumber = searchParams.get('tableNumber');

    const where: any = {};
    if (status) where.status = status;
    if (tableNumber) where.tableNumber = tableNumber;

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
      },
    });

    const formatted = orders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({
        ...item,
        addons: parseJsonField(item.addons, []),
      })),
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tableNumber, customerName, items, notes } = body;

    if (!tableNumber || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Table number and order items are required' },
        { status: 400 }
      );
    }

    // Get highest order number
    const lastOrder = await prisma.order.findFirst({
      orderBy: { createdAt: 'desc' },
      select: { orderNumber: true },
    });

    const nextOrderNumber = lastOrder ? lastOrder.orderNumber + 1 : 101;
    const totalAmount = items.reduce((sum: number, item: any) => sum + item.totalItemPrice, 0);

    const order = await prisma.order.create({
      data: {
        orderNumber: nextOrderNumber,
        tableNumber,
        customerName: customerName || 'Guest',
        status: 'PENDING',
        totalAmount,
        notes: notes || null,
        items: {
          create: items.map((item: any) => ({
            foodItemId: item.foodItemId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            variantName: item.selectedVariant ? item.selectedVariant.name : null,
            addons: JSON.stringify(item.selectedAddons || []),
          })),
        },
      },
      include: {
        items: true,
      },
    });

    // Increment ordersCount for ordered items
    for (const item of items) {
      await prisma.foodItem.update({
        where: { id: item.foodItemId },
        data: { ordersCount: { increment: item.quantity } },
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, data: order });
  } catch (error) {
    console.error('Failed to create order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
