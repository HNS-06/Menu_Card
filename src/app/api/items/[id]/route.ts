import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const item = await prisma.foodItem.findUnique({
      where: { id: params.id },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
    });

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'Item not found' },
        { status: 404 }
      );
    }

    // Increment views count
    await prisma.foodItem.update({
      where: { id: params.id },
      data: { viewsCount: { increment: 1 } },
    });

    const formatted = {
      ...item,
      variants: parseJsonField(item.variants, []),
      addons: parseJsonField(item.addons, []),
      ingredients: parseJsonField(item.ingredients, []),
      allergens: parseJsonField(item.allergens, []),
      tags: parseJsonField(item.tags, []),
    };

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error('Failed to fetch item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch item' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      categoryId,
      price,
      image,
      variants,
      addons,
      ingredients,
      allergens,
      tags,
      spiceLevel,
      dietaryType,
      preparationTime,
      calories,
      isPopular,
      isFeatured,
      isAvailable,
      displayOrder,
    } = body;

    const updated = await prisma.foodItem.update({
      where: { id: params.id },
      data: {
        name,
        description,
        categoryId,
        price: parseFloat(price),
        image,
        variants: JSON.stringify(variants || []),
        addons: JSON.stringify(addons || []),
        ingredients: JSON.stringify(ingredients || []),
        allergens: JSON.stringify(allergens || []),
        tags: JSON.stringify(tags || []),
        spiceLevel,
        dietaryType,
        preparationTime,
        calories: calories ? parseInt(calories) : null,
        isPopular: !!isPopular,
        isFeatured: !!isFeatured,
        isAvailable: !!isAvailable,
        displayOrder: displayOrder !== undefined ? parseInt(displayOrder) : undefined,
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Failed to update item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update item' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.foodItem.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Failed to delete item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete item' },
      { status: 500 }
    );
  }
}
