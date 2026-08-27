import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { foodItemId, customerName, rating, comment } = await request.json();

    if (!foodItemId || !rating) {
      return NextResponse.json({ success: false, error: 'Food item and rating are required' }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: {
        foodItemId,
        customerName: customerName || 'Guest',
        rating: parseFloat(rating),
        comment: comment || null,
      },
    });

    // Update food item average rating
    const allReviews = await prisma.review.findMany({
      where: { foodItemId },
      select: { rating: true },
    });

    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await prisma.foodItem.update({
      where: { id: foodItemId },
      data: { rating: parseFloat(avgRating.toFixed(1)) },
    });

    return NextResponse.json({ success: true, data: review });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to submit review' }, { status: 500 });
  }
}
