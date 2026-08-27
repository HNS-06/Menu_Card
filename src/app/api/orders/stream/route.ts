import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET() {
  const encoder = new TextEncoder();
  let isClosed = false;

  const stream = new ReadableStream({
    async start(controller) {
      const sendOrders = async () => {
        if (isClosed) return;
        try {
          const orders = await prisma.order.findMany({
            orderBy: { createdAt: 'desc' },
            take: 50,
            include: { items: true },
          });

          const formatted = orders.map((o) => ({
            ...o,
            items: o.items.map((i) => ({ ...i, addons: parseJsonField(i.addons, []) })),
          }));

          const data = `data: ${JSON.stringify(formatted)}\n\n`;
          if (!isClosed) {
            controller.enqueue(encoder.encode(data));
          }
        } catch (e) {
          // Stream closed by client
        }
      };

      // Send initial data immediately
      await sendOrders();

      // Poll interval every 3 seconds for real-time kitchen updates
      const interval = setInterval(sendOrders, 3000);

      // Clean up when client disconnects
      return () => {
        isClosed = true;
        clearInterval(interval);
      };
    },
    cancel() {
      isClosed = true;
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
